import { Mp3Encoder } from '@breezystack/lamejs';

export interface LiveRecordingChain {
  outputStream: MediaStream;
  analyser: AnalyserNode;
  setNoiseReduction: (enabled: boolean) => void;
  cleanup: () => Promise<void>;
}

/**
 * Picks the best supported MIME type for MediaRecorder in the current browser/WebView.
 */
export function pickBestRecorderMimeType(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4;codecs=mp4a.40.2',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const mime of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) {
        return mime;
      }
    } catch {
      // Ignore probe error
    }
  }
  return '';
}

/**
 * Requests microphone access with optional WebRTC hardware DSP constraints
 * and builds a real-time Web Audio graph for live noise reduction + waveform analysis.
 */
export async function requestMicrophoneStream(
  noiseReductionEnabled: boolean
): Promise<MediaStream> {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error('Microphone recording is not supported on this device or browser.');
  }

  return navigator.mediaDevices.getUserMedia({
    audio: {
      channelCount: 1,
      echoCancellation: noiseReductionEnabled,
      noiseSuppression: noiseReductionEnabled,
      autoGainControl: noiseReductionEnabled,
    },
    video: false,
  });
}

export function createLiveRecordingChain(
  micStream: MediaStream,
  initialNoiseReduction: boolean
): LiveRecordingChain {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();
  if (ctx.state === 'suspended') {
    void ctx.resume();
  }

  const source = ctx.createMediaStreamSource(micStream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 256;
  analyser.smoothingTimeConstant = 0.72;

  // Raw path (bypass DSP)
  const rawGain = ctx.createGain();

  // Processed noise-reduction path:
  // 1) High-pass filter cuts fan, wind, traffic rumble below 90 Hz
  const highPass = ctx.createBiquadFilter();
  highPass.type = 'highpass';
  highPass.frequency.value = 92;
  highPass.Q.value = 0.8;

  // 2) Low-shelf tames boomy proximity mud around 175 Hz
  const lowCut = ctx.createBiquadFilter();
  lowCut.type = 'lowshelf';
  lowCut.frequency.value = 175;
  lowCut.gain.value = -4.5;

  // 3) Voice clarity presence boost around 2.6 kHz
  const voicePresence = ctx.createBiquadFilter();
  voicePresence.type = 'peaking';
  voicePresence.frequency.value = 2600;
  voicePresence.Q.value = 1.1;
  voicePresence.gain.value = 3.5;

  // 4) Low-pass filter gently rolls off high-frequency hiss above 8.4 kHz
  const lowPass = ctx.createBiquadFilter();
  lowPass.type = 'lowpass';
  lowPass.frequency.value = 8400;
  lowPass.Q.value = 0.7;

  // 5) Soft voice compressor keeps speech consistent
  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = -24;
  compressor.knee.value = 18;
  compressor.ratio.value = 3.5;
  compressor.attack.value = 0.008;
  compressor.release.value = 0.16;

  // 6) Adaptive noise gate gain controlled by short-window RMS envelope
  const gateGain = ctx.createGain();
  gateGain.gain.value = 1;

  const processedGain = ctx.createGain();
  const destination = ctx.createMediaStreamDestination();

  // Wire analyser directly from selected mix so live waveform reflects active chain
  source.connect(rawGain);
  rawGain.connect(analyser);
  rawGain.connect(destination);

  source.connect(highPass);
  highPass.connect(lowCut);
  lowCut.connect(voicePresence);
  voicePresence.connect(lowPass);
  lowPass.connect(compressor);
  compressor.connect(gateGain);
  gateGain.connect(processedGain);
  processedGain.connect(analyser);
  processedGain.connect(destination);

  let nrActive = initialNoiseReduction;
  const applyMode = (enabled: boolean) => {
    nrActive = enabled;
    const now = ctx.currentTime;
    rawGain.gain.setTargetAtTime(enabled ? 0 : 1, now, 0.02);
    processedGain.gain.setTargetAtTime(enabled ? 1 : 0, now, 0.02);

    // Also update live mic track constraints if supported
    micStream.getAudioTracks().forEach((track) => {
      if (typeof track.applyConstraints === 'function') {
        void track
          .applyConstraints({
            echoCancellation: enabled,
            noiseSuppression: enabled,
            autoGainControl: enabled,
          })
          .catch(() => {});
      }
    });
  };
  applyMode(initialNoiseReduction);

  // Subtle adaptive noise gate loop during noise reduction
  const timeBuf = new Float32Array(analyser.fftSize);
  let rafId = 0;
  let noiseFloor = 0.008;
  let closed = false;

  const updateGate = () => {
    if (closed) return;
    if (nrActive) {
      analyser.getFloatTimeDomainData(timeBuf);
      let sum = 0;
      for (let i = 0; i < timeBuf.length; i += 1) {
        const v = timeBuf[i];
        sum += v * v;
      }
      const rms = Math.sqrt(sum / timeBuf.length);
      // Track slow ambient floor without drifting into speech peaks
      if (rms < noiseFloor * 1.8) {
        noiseFloor = noiseFloor * 0.96 + rms * 0.04;
      } else {
        noiseFloor = noiseFloor * 0.998 + rms * 0.002;
      }
      const threshold = Math.max(0.012, noiseFloor * 2.1);
      const targetGate = rms >= threshold ? 1.0 : Math.max(0.22, (rms / threshold) * 0.7);
      gateGain.gain.setTargetAtTime(targetGate, ctx.currentTime, rms >= threshold ? 0.012 : 0.09);
    } else {
      gateGain.gain.setTargetAtTime(1.0, ctx.currentTime, 0.02);
    }
    rafId = window.requestAnimationFrame(updateGate);
  };
  rafId = window.requestAnimationFrame(updateGate);

  return {
    outputStream: destination.stream,
    analyser,
    setNoiseReduction: applyMode,
    cleanup: async () => {
      closed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      try {
        source.disconnect();
        destination.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      if (ctx.state !== 'closed') {
        await ctx.close().catch(() => {});
      }
    },
  };
}

/**
 * Decodes an audio Blob into an AudioBuffer offline using Web Audio API.
 */
export async function decodeAudioBlob(blob: Blob): Promise<AudioBuffer> {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();
  try {
    const arrayBuffer = await blob.arrayBuffer();
    const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
    return decoded;
  } finally {
    if (ctx.state !== 'closed') {
      await ctx.close().catch(() => {});
    }
  }
}

/**
 * Extracts normalized amplitude bars (0..1) from a recorded audio Blob.
 */
export async function extractWaveformPeaks(blob: Blob, barCount = 64): Promise<number[]> {
  try {
    const buffer = await decodeAudioBlob(blob);
    const data = buffer.getChannelData(0);
    const step = Math.max(1, Math.floor(data.length / barCount));
    const peaks: number[] = [];
    let maxPeak = 0.001;

    for (let i = 0; i < barCount; i += 1) {
      const start = i * step;
      const end = Math.min(data.length, start + step);
      let peak = 0;
      for (let j = start; j < end; j += 1) {
        const abs = Math.abs(data[j]);
        if (abs > peak) peak = abs;
      }
      if (peak > maxPeak) maxPeak = peak;
      peaks.push(peak);
    }

    return peaks.map((p) => Math.max(0.08, Math.min(1, p / maxPeak)));
  } catch {
    return Array.from({ length: barCount }, () => 0.25);
  }
}

// ---------- Fast Radix-2 Cooley-Tukey FFT (in-place) ----------

function fftInPlace(re: Float32Array, im: Float32Array, inverse: boolean): void {
  const n = re.length;
  let j = 0;
  for (let i = 0; i < n; i += 1) {
    if (i < j) {
      const tr = re[i];
      const ti = im[i];
      re[i] = re[j];
      im[i] = im[j];
      re[j] = tr;
      im[j] = ti;
    }
    let m = n >> 1;
    while (m >= 1 && j >= m) {
      j -= m;
      m >>= 1;
    }
    j += m;
  }

  const sign = inverse ? 1 : -1;
  for (let len = 2; len <= n; len <<= 1) {
    const half = len >> 1;
    const angle = (sign * 2 * Math.PI) / len;
    const wStepRe = Math.cos(angle);
    const wStepIm = Math.sin(angle);

    for (let i = 0; i < n; i += len) {
      let wRe = 1;
      let wIm = 0;
      for (let k = 0; k < half; k += 1) {
        const evenIdx = i + k;
        const oddIdx = evenIdx + half;
        const oddRe = re[oddIdx] * wRe - im[oddIdx] * wIm;
        const oddIm = re[oddIdx] * wIm + im[oddIdx] * wRe;

        re[oddIdx] = re[evenIdx] - oddRe;
        im[oddIdx] = im[evenIdx] - oddIm;
        re[evenIdx] += oddRe;
        im[evenIdx] += oddIm;

        const nextWRe = wRe * wStepRe - wIm * wStepIm;
        wIm = wRe * wStepIm + wIm * wStepRe;
        wRe = nextWRe;
      }
    }
  }

  if (inverse) {
    for (let i = 0; i < n; i += 1) {
      re[i] /= n;
      im[i] /= n;
    }
  }
}

/**
 * Applies real offline spectral noise reduction + voice clarity EQ + normalization
 * to a mono channel buffer using STFT minimum-statistics noise estimation & Wiener filtering.
 */
function denoiseMonoChannel(input: Float32Array, sampleRate: number): Float32Array {
  const len = input.length;
  if (len < 2048) return input.slice();

  const fftSize = 1024;
  const hop = 256;
  const bins = fftSize / 2 + 1;

  // Periodic Hann window
  const win = new Float32Array(fftSize);
  for (let i = 0; i < fftSize; i += 1) {
    win[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / fftSize));
  }

  const paddedLen = len + fftSize;
  const padded = new Float32Array(paddedLen);
  padded.set(input, 0);

  const frameCount = Math.max(1, Math.floor((paddedLen - fftSize) / hop) + 1);
  const frameReList: Float32Array[] = new Array(frameCount);
  const frameImList: Float32Array[] = new Array(frameCount);
  const frameEnergies = new Float32Array(frameCount);

  // 1) Forward STFT & frame energy analysis
  for (let f = 0; f < frameCount; f += 1) {
    const offset = f * hop;
    const re = new Float32Array(fftSize);
    const im = new Float32Array(fftSize);
    let energy = 0;
    for (let i = 0; i < fftSize; i += 1) {
      const sample = padded[offset + i] * win[i];
      re[i] = sample;
      energy += sample * sample;
    }
    fftInPlace(re, im, false);
    frameReList[f] = re;
    frameImList[f] = im;
    frameEnergies[f] = energy / fftSize;
  }

  // 2) Estimate stationary noise floor spectrum from quietest ~18% frames (and initial frames)
  const sortedIdx = Array.from({ length: frameCount }, (_, idx) => idx).sort(
    (a, b) => frameEnergies[a] - frameEnergies[b]
  );
  const noiseSampleCount = Math.max(2, Math.min(frameCount, Math.ceil(frameCount * 0.18)));
  const noisePower = new Float32Array(bins);

  for (let n = 0; n < noiseSampleCount; n += 1) {
    const idx = sortedIdx[n];
    const re = frameReList[idx];
    const im = frameImList[idx];
    for (let k = 0; k < bins; k += 1) {
      noisePower[k] += re[k] * re[k] + im[k] * im[k];
    }
  }
  for (let k = 0; k < bins; k += 1) {
    noisePower[k] /= noiseSampleCount;
  }

  // Compute frequency-dependent clarity weighting (attenuate rumble < 90 Hz and hiss > 9 kHz, preserve voice)
  const freqGain = new Float32Array(bins);
  for (let k = 0; k < bins; k += 1) {
    const hz = (k * sampleRate) / fftSize;
    let g = 1.0;
    if (hz < 85) {
      g *= Math.max(0.08, hz / 85);
    } else if (hz > 1400 && hz < 4200) {
      // Gentle speech articulation presence boost
      const bell = Math.sin(((hz - 1400) / 2800) * Math.PI);
      g *= 1 + 0.18 * bell;
    } else if (hz > 8500) {
      const roll = Math.max(0.25, 1 - (hz - 8500) / 6000);
      g *= roll;
    }
    freqGain[k] = g;
  }

  // 3) Temporally-smoothed Wiener spectral subtraction + overlap-add synthesis
  const output = new Float32Array(paddedLen);
  const norm = new Float32Array(paddedLen);
  const prevGain = new Float32Array(bins).fill(1);
  const oversubtract = 1.65;
  const spectralFloor = 0.085;

  for (let f = 0; f < frameCount; f += 1) {
    const re = frameReList[f];
    const im = frameImList[f];

    for (let k = 0; k < bins; k += 1) {
      const magSq = re[k] * re[k] + im[k] * im[k];
      const nSq = noisePower[k] * oversubtract;
      const snrClean = Math.max(0, magSq - nSq);
      const rawGain = magSq > 1e-12 ? Math.max(spectralFloor, snrClean / (snrClean + nSq + 1e-12)) : spectralFloor;
      // Smooth gain across consecutive frames to prevent musical noise
      const smoothed = prevGain[k] * 0.45 + rawGain * 0.55;
      prevGain[k] = smoothed;

      const finalGain = smoothed * freqGain[k];
      re[k] *= finalGain;
      im[k] *= finalGain;

      if (k > 0 && k < fftSize / 2) {
        const conjIdx = fftSize - k;
        re[conjIdx] *= finalGain;
        im[conjIdx] *= finalGain;
      }
    }

    fftInPlace(re, im, true);

    const offset = f * hop;
    for (let i = 0; i < fftSize; i += 1) {
      output[offset + i] += re[i] * win[i];
      norm[offset + i] += win[i] * win[i];
    }
  }

  const trimmed = new Float32Array(len);
  let maxAbs = 0.0001;
  for (let i = 0; i < len; i += 1) {
    const val = norm[i] > 1e-6 ? output[i] / norm[i] : output[i];
    trimmed[i] = val;
    const abs = Math.abs(val);
    if (abs > maxAbs) maxAbs = abs;
  }

  // Normalize gently to -1 dBFS (~0.89) if speech is quiet or close to clipping
  const targetPeak = 0.89;
  const scale = maxAbs > 0.05 ? Math.min(2.4, targetPeak / maxAbs) : 1.0;
  for (let i = 0; i < len; i += 1) {
    trimmed[i] = Math.max(-0.98, Math.min(0.98, trimmed[i] * scale));
  }

  return trimmed;
}

/**
 * Post-recording offline noise reduction: takes any recorded Blob, cleans background noise,
 * boosts voice clarity, and returns a clean lossless WAV Blob.
 */
export async function applyOfflineNoiseReduction(inputBlob: Blob): Promise<Blob> {
  const decoded = await decodeAudioBlob(inputBlob);
  const channelCount = decoded.numberOfChannels;
  const sampleRate = decoded.sampleRate;
  const length = decoded.length;

  // Run Web Audio high-pass + presence filter first, then STFT spectral denoiser
  const OfflineCtx =
    window.OfflineAudioContext ||
    (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext })
      .webkitOfflineAudioContext;
  const offline = new OfflineCtx(channelCount, length, sampleRate);
  const src = offline.createBufferSource();
  src.buffer = decoded;

  const hp = offline.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 85;

  const presence = offline.createBiquadFilter();
  presence.type = 'peaking';
  presence.frequency.value = 2500;
  presence.Q.value = 1.0;
  presence.gain.value = 2.5;

  src.connect(hp);
  hp.connect(presence);
  presence.connect(offline.destination);
  src.start(0);

  const preFiltered = await offline.startRendering();
  const denoisedChannels: Float32Array[] = [];
  for (let ch = 0; ch < preFiltered.numberOfChannels; ch += 1) {
    denoisedChannels.push(denoiseMonoChannel(preFiltered.getChannelData(ch), sampleRate));
  }

  return encodeChannelsToWavBlob(denoisedChannels, sampleRate);
}

// ---------- PCM / WAV / MP3 Encoders ----------

export function encodeChannelsToWavBlob(channels: Float32Array[], sampleRate: number): Blob {
  const numChannels = Math.max(1, channels.length);
  const length = channels[0]?.length || 0;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = length * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < length; i += 1) {
    for (let ch = 0; ch < numChannels; ch += 1) {
      const s = Math.max(-1, Math.min(1, channels[ch][i] || 0));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

export async function encodeAudioBlobToWav(blob: Blob): Promise<Blob> {
  if (blob.type === 'audio/wav' || blob.type === 'audio/wave') {
    return blob;
  }
  const buffer = await decodeAudioBlob(blob);
  const channels: Float32Array[] = [];
  for (let ch = 0; ch < buffer.numberOfChannels; ch += 1) {
    channels.push(buffer.getChannelData(ch));
  }
  return encodeChannelsToWavBlob(channels, buffer.sampleRate);
}

function floatToInt16Pcm(input: Float32Array): Int16Array {
  const out = new Int16Array(input.length);
  for (let i = 0; i < input.length; i += 1) {
    const s = Math.max(-1, Math.min(1, input[i]));
    out[i] = s < 0 ? Math.round(s * 0x8000) : Math.round(s * 0x7fff);
  }
  return out;
}

export async function encodeAudioBlobToMp3(blob: Blob, kbps = 128): Promise<Blob> {
  const buffer = await decodeAudioBlob(blob);
  const numChannels = Math.min(2, buffer.numberOfChannels);
  const sampleRate = buffer.sampleRate;
  const encoder = new Mp3Encoder(numChannels, sampleRate, kbps);

  const left = floatToInt16Pcm(buffer.getChannelData(0));
  const right = numChannels > 1 ? floatToInt16Pcm(buffer.getChannelData(1)) : undefined;

  const mp3Parts: Uint8Array[] = [];
  const blockSize = 1152;
  for (let i = 0; i < left.length; i += blockSize) {
    const leftChunk = left.subarray(i, i + blockSize);
    const rightChunk = right ? right.subarray(i, i + blockSize) : undefined;
    const encoded = encoder.encodeBuffer(leftChunk, rightChunk);
    if (encoded.length > 0) {
      mp3Parts.push(new Uint8Array(encoded));
    }
  }

  const tail = encoder.flush();
  if (tail.length > 0) {
    mp3Parts.push(new Uint8Array(tail));
  }

  const blobParts: BlobPart[] = mp3Parts.map((chunk) => {
    const copy = new Uint8Array(chunk.byteLength);
    copy.set(chunk);
    return copy.buffer;
  });

  return new Blob(blobParts, { type: 'audio/mpeg' });
}

// ---------- AAC (ADTS) & M4A (ISO-BMFF) Offline Encoders ----------

export type VoiceExportFormat = 'mp3' | 'wav' | 'aac' | 'm4a';

const AAC_SAMPLE_RATES = [
  96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000, 12000, 11025, 8000, 7350,
];

function getAacSampleRateIndex(sampleRate: number): number {
  const exact = AAC_SAMPLE_RATES.indexOf(sampleRate);
  if (exact !== -1) return exact;
  let bestIdx = 4; // 44100
  let bestDiff = Infinity;
  for (let i = 0; i < AAC_SAMPLE_RATES.length; i += 1) {
    const diff = Math.abs(AAC_SAMPLE_RATES[i] - sampleRate);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return bestIdx;
}

async function normalizeBufferForAac(buffer: AudioBuffer): Promise<AudioBuffer> {
  const numChannels = Math.min(2, Math.max(1, buffer.numberOfChannels));
  const targetRate = AAC_SAMPLE_RATES.includes(buffer.sampleRate) ? buffer.sampleRate : 44100;
  if (buffer.sampleRate === targetRate && buffer.numberOfChannels === numChannels) {
    return buffer;
  }

  const OfflineCtx =
    window.OfflineAudioContext ||
    (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext })
      .webkitOfflineAudioContext;
  const targetLength = Math.max(1, Math.ceil((buffer.length * targetRate) / buffer.sampleRate));
  const offline = new OfflineCtx(numChannels, targetLength, targetRate);
  const src = offline.createBufferSource();
  src.buffer = buffer;
  src.connect(offline.destination);
  src.start(0);
  return offline.startRendering();
}

function buildAdtsHeader(frameByteLen: number, sampleRate: number, channels: number): Uint8Array {
  const packetLen = frameByteLen + 7;
  const freqIdx = getAacSampleRateIndex(sampleRate);
  const profile = 2; // AAC-LC
  const header = new Uint8Array(7);
  header[0] = 0xff;
  header[1] = 0xf1; // MPEG-4, Layer 0, no CRC
  header[2] = (((profile - 1) & 0x03) << 6) | ((freqIdx & 0x0f) << 2) | ((channels >> 2) & 0x01);
  header[3] = ((channels & 0x03) << 6) | ((packetLen >> 11) & 0x03);
  header[4] = (packetLen >> 3) & 0xff;
  header[5] = ((packetLen & 0x07) << 5) | 0x1f;
  header[6] = 0xfc;
  return header;
}

function stripAdtsIfPresent(chunk: Uint8Array): Uint8Array {
  if (chunk.length > 7 && chunk[0] === 0xff && (chunk[1] & 0xf0) === 0xf0) {
    const hasCrc = (chunk[1] & 0x01) === 0;
    const headerLen = hasCrc ? 9 : 7;
    if (chunk.length > headerLen) {
      return chunk.subarray(headerLen);
    }
  }
  return chunk;
}

interface EncodedAacResult {
  rawFrames: Uint8Array[];
  sampleRate: number;
  channels: number;
  audioSpecificConfig: Uint8Array;
  bitrate: number;
}

async function encodeAudioBufferToAacFrames(
  inputBuffer: AudioBuffer,
  bitrate = 128_000
): Promise<EncodedAacResult> {
  if (typeof AudioEncoder === 'undefined' || typeof AudioData === 'undefined') {
    throw new Error(
      'AAC/M4A hardware encoding is not supported in this browser. Try Android/Chrome/Safari or export as MP3/WAV.'
    );
  }

  const buffer = await normalizeBufferForAac(inputBuffer);
  const sampleRate = buffer.sampleRate;
  const channels = Math.min(2, Math.max(1, buffer.numberOfChannels));

  const config: AudioEncoderConfig = {
    codec: 'mp4a.40.2',
    sampleRate,
    numberOfChannels: channels,
    bitrate,
  };

  const support = await AudioEncoder.isConfigSupported(config).catch(() => ({ supported: false }));
  if (!support.supported) {
    throw new Error(
      'AAC/M4A encoding is unavailable on this browser engine. Please export as MP3 or WAV.'
    );
  }

  const rawFrames: Uint8Array[] = [];
  let audioSpecificConfig: Uint8Array | null = null;
  let encodeError: Error | null = null;

  const encoder = new AudioEncoder({
    output: (chunk, meta) => {
      const bytes = new Uint8Array(chunk.byteLength);
      chunk.copyTo(bytes);
      rawFrames.push(stripAdtsIfPresent(bytes));

      if (!audioSpecificConfig && meta?.decoderConfig?.description) {
        const desc = meta.decoderConfig.description;
        if (desc instanceof ArrayBuffer) {
          audioSpecificConfig = new Uint8Array(desc.slice(0));
        } else if (ArrayBuffer.isView(desc)) {
          audioSpecificConfig = new Uint8Array(
            desc.buffer.slice(desc.byteOffset, desc.byteOffset + desc.byteLength)
          );
        }
      }
    },
    error: (err) => {
      encodeError = err instanceof Error ? err : new Error('AAC encoder error');
    },
  });

  encoder.configure(config);

  const chunkFrames = 1024;
  const ch0 = buffer.getChannelData(0);
  const ch1 = channels > 1 ? buffer.getChannelData(1) : null;

  for (let offset = 0; offset < buffer.length; offset += chunkFrames) {
    if (encodeError) break;
    const count = Math.min(chunkFrames, buffer.length - offset);
    const planar = new Float32Array(count * channels);
    planar.set(ch0.subarray(offset, offset + count), 0);
    if (ch1) {
      planar.set(ch1.subarray(offset, offset + count), count);
    }

    const audioData = new AudioData({
      format: 'f32-planar',
      sampleRate,
      numberOfFrames: count,
      numberOfChannels: channels,
      timestamp: Math.round((offset / sampleRate) * 1_000_000),
      data: planar,
    });
    encoder.encode(audioData);
    audioData.close();
  }

  await encoder.flush();
  encoder.close();

  if (encodeError) {
    throw encodeError;
  }
  if (rawFrames.length === 0) {
    throw new Error('Could not encode AAC audio frames.');
  }

  if (!audioSpecificConfig) {
    const freqIdx = getAacSampleRateIndex(sampleRate);
    const cfg = (2 << 11) | ((freqIdx & 0x0f) << 7) | ((channels & 0x0f) << 3);
    audioSpecificConfig = new Uint8Array([(cfg >> 8) & 0xff, cfg & 0xff]);
  }

  return {
    rawFrames,
    sampleRate,
    channels,
    audioSpecificConfig,
    bitrate,
  };
}

// ---------- Minimal Spec-Compliant ISO-BMFF (.m4a) Muxer ----------

function concatBytes(chunks: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(total);
  let pos = 0;
  for (const c of chunks) {
    out.set(c, pos);
    pos += c.length;
  }
  return out;
}

function u32be(val: number): Uint8Array {
  const b = new Uint8Array(4);
  new DataView(b.buffer).setUint32(0, val >>> 0, false);
  return b;
}

function u16be(val: number): Uint8Array {
  const b = new Uint8Array(2);
  new DataView(b.buffer).setUint16(0, val & 0xffff, false);
  return b;
}

function asciiBytes(str: string): Uint8Array {
  const out = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i += 1) {
    out[i] = str.charCodeAt(i) & 0xff;
  }
  return out;
}

function makeBox(type: string, ...payloads: Uint8Array[]): Uint8Array {
  let payloadLen = 0;
  for (const p of payloads) payloadLen += p.length;
  const total = 8 + payloadLen;
  const out = new Uint8Array(total);
  new DataView(out.buffer).setUint32(0, total >>> 0, false);
  out.set(asciiBytes(type), 4);
  let pos = 8;
  for (const p of payloads) {
    out.set(p, pos);
    pos += p.length;
  }
  return out;
}

function makeFullBox(
  type: string,
  version: number,
  flags: number,
  ...payloads: Uint8Array[]
): Uint8Array {
  const vf = new Uint8Array(4);
  vf[0] = version & 0xff;
  vf[1] = (flags >> 16) & 0xff;
  vf[2] = (flags >> 8) & 0xff;
  vf[3] = flags & 0xff;
  return makeBox(type, vf, ...payloads);
}

function encodeDescriptor(tag: number, content: Uint8Array): Uint8Array {
  const out = new Uint8Array(2 + content.length);
  out[0] = tag & 0xff;
  out[1] = content.length & 0x7f;
  out.set(content, 2);
  return out;
}

function buildEsdsBox(audioSpecificConfig: Uint8Array, bitrate: number): Uint8Array {
  const decSpecific = encodeDescriptor(0x05, audioSpecificConfig);

  const decConfigPayload = new Uint8Array(13 + decSpecific.length);
  decConfigPayload[0] = 0x40; // Audio ISO/IEC 14496-3 (AAC)
  decConfigPayload[1] = 0x15; // streamType AudioStream (0x05 << 2) | 1
  decConfigPayload[2] = 0x00;
  decConfigPayload[3] = 0x18;
  decConfigPayload[4] = 0x00;
  const dv = new DataView(decConfigPayload.buffer);
  dv.setUint32(5, bitrate >>> 0, false);
  dv.setUint32(9, bitrate >>> 0, false);
  decConfigPayload.set(decSpecific, 13);
  const decConfig = encodeDescriptor(0x04, decConfigPayload);

  const slConfig = encodeDescriptor(0x06, new Uint8Array([0x02]));
  const esPayload = concatBytes([new Uint8Array([0x00, 0x01, 0x00]), decConfig, slConfig]);
  const esDesc = encodeDescriptor(0x03, esPayload);
  return makeFullBox('esds', 0, 0, esDesc);
}

function buildIdentityMatrix(): Uint8Array {
  const m = new Uint8Array(36);
  const dv = new DataView(m.buffer);
  dv.setUint32(0, 0x00010000, false);
  dv.setUint32(16, 0x00010000, false);
  dv.setUint32(32, 0x40000000, false);
  return m;
}

function muxAacFramesToM4a(encoded: EncodedAacResult): ArrayBuffer {
  const { rawFrames, sampleRate, channels, audioSpecificConfig, bitrate } = encoded;
  const frameCount = rawFrames.length;
  const totalSamples = frameCount * 1024;

  const ftyp = makeBox(
    'ftyp',
    asciiBytes('M4A '),
    u32be(0),
    asciiBytes('M4A '),
    asciiBytes('mp42'),
    asciiBytes('isom')
  );

  // mvhd (version 0)
  const mvhd = makeFullBox(
    'mvhd',
    0,
    0,
    u32be(0), // creation_time
    u32be(0), // modification_time
    u32be(sampleRate),
    u32be(totalSamples),
    u32be(0x00010000), // rate 1.0
    u16be(0x0100), // volume 1.0
    new Uint8Array(10), // reserved
    buildIdentityMatrix(),
    new Uint8Array(24), // pre_defined
    u32be(2) // next_track_ID
  );

  // tkhd (version 0, flags = 7 -> enabled | in_movie | in_preview)
  const tkhd = makeFullBox(
    'tkhd',
    0,
    7,
    u32be(0),
    u32be(0),
    u32be(1), // track_ID
    u32be(0),
    u32be(totalSamples),
    new Uint8Array(8),
    u16be(0),
    u16be(0),
    u16be(0x0100), // volume
    u16be(0),
    buildIdentityMatrix(),
    u32be(0), // width
    u32be(0) // height
  );

  // mdhd (version 0)
  const mdhd = makeFullBox(
    'mdhd',
    0,
    0,
    u32be(0),
    u32be(0),
    u32be(sampleRate),
    u32be(totalSamples),
    u16be(0x55c4), // 'und'
    u16be(0)
  );

  const hdlr = makeFullBox(
    'hdlr',
    0,
    0,
    u32be(0),
    asciiBytes('soun'),
    new Uint8Array(12),
    asciiBytes('SoundHandler\0')
  );

  const smhd = makeFullBox('smhd', 0, 0, u16be(0), u16be(0));
  const urlBox = makeFullBox('url ', 0, 1);
  const dref = makeFullBox('dref', 0, 0, u32be(1), urlBox);
  const dinf = makeBox('dinf', dref);

  const mp4aEntry = makeBox(
    'mp4a',
    new Uint8Array(6), // reserved
    u16be(1), // data_reference_index
    new Uint8Array(8), // reserved
    u16be(channels),
    u16be(16), // sampleSize
    u16be(0),
    u16be(0),
    u32be((sampleRate & 0xffff) << 16),
    buildEsdsBox(audioSpecificConfig, bitrate)
  );
  const stsd = makeFullBox('stsd', 0, 0, u32be(1), mp4aEntry);
  const stts = makeFullBox('stts', 0, 0, u32be(1), u32be(frameCount), u32be(1024));
  const stsc = makeFullBox('stsc', 0, 0, u32be(1), u32be(1), u32be(frameCount), u32be(1));

  const stszSizes = new Uint8Array(frameCount * 4);
  const stszDv = new DataView(stszSizes.buffer);
  for (let i = 0; i < frameCount; i += 1) {
    stszDv.setUint32(i * 4, rawFrames[i].length >>> 0, false);
  }
  const stsz = makeFullBox('stsz', 0, 0, u32be(0), u32be(frameCount), stszSizes);

  // Measure moov size first so stco offset points exactly into mdat payload
  const placeholderStco = makeFullBox('stco', 0, 0, u32be(1), u32be(0));
  const measureMoov = (stcoBox: Uint8Array) => {
    const stbl = makeBox('stbl', stsd, stts, stsc, stsz, stcoBox);
    const minf = makeBox('minf', smhd, dinf, stbl);
    const mdia = makeBox('mdia', mdhd, hdlr, minf);
    const trak = makeBox('trak', tkhd, mdia);
    return makeBox('moov', mvhd, trak);
  };

  const moovSize = measureMoov(placeholderStco).length;
  const mdatPayloadOffset = ftyp.length + moovSize + 8;
  const realStco = makeFullBox('stco', 0, 0, u32be(1), u32be(mdatPayloadOffset));
  const moov = measureMoov(realStco);

  const mdatPayload = concatBytes(rawFrames);
  const mdat = makeBox('mdat', mdatPayload);

  const finalBytes = concatBytes([ftyp, moov, mdat]);
  const out = new ArrayBuffer(finalBytes.byteLength);
  new Uint8Array(out).set(finalBytes);
  return out;
}

export async function encodeAudioBlobToAac(blob: Blob, bitrate = 128_000): Promise<Blob> {
  const buffer = await decodeAudioBlob(blob);
  const encoded = await encodeAudioBufferToAacFrames(buffer, bitrate);
  const parts: BlobPart[] = [];
  for (const frame of encoded.rawFrames) {
    const hdr = buildAdtsHeader(frame.length, encoded.sampleRate, encoded.channels);
    const out = new ArrayBuffer(hdr.length + frame.length);
    const view = new Uint8Array(out);
    view.set(hdr, 0);
    view.set(frame, hdr.length);
    parts.push(out);
  }
  return new Blob(parts, { type: 'audio/aac' });
}

export async function encodeAudioBlobToM4a(blob: Blob, bitrate = 128_000): Promise<Blob> {
  const buffer = await decodeAudioBlob(blob);
  const encoded = await encodeAudioBufferToAacFrames(buffer, bitrate);
  const m4aBuffer = muxAacFramesToM4a(encoded);
  return new Blob([m4aBuffer], { type: 'audio/mp4' });
}

// ---------- Save to Device / Folder Picker / Share ----------

function getMimeForExt(ext: VoiceExportFormat): string {
  switch (ext) {
    case 'mp3':
      return 'audio/mpeg';
    case 'aac':
      return 'audio/aac';
    case 'm4a':
      return 'audio/mp4';
    case 'wav':
    default:
      return 'audio/wav';
  }
}

function getExtFromFilename(filename: string): VoiceExportFormat {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.mp3')) return 'mp3';
  if (lower.endsWith('.aac')) return 'aac';
  if (lower.endsWith('.m4a')) return 'm4a';
  return 'wav';
}

export function sanitizeAudioFileName(title: string, ext: VoiceExportFormat): string {
  const cleaned = title
    .trim()
    .replace(/[^a-zA-Z0-9_\-\s]/g, '')
    .replace(/\s+/g, '_')
    .slice(0, 64);
  return `${cleaned || 'Voice_Recording'}.${ext}`;
}

export async function saveAudioToDevice(
  blob: Blob,
  filename: string,
  options?: { pickFolder?: boolean }
): Promise<'folder' | 'android' | 'downloads' | 'cancelled'> {
  const ext = getExtFromFilename(filename);
  const mime = getMimeForExt(ext);
  const descriptionMap: Record<VoiceExportFormat, string> = {
    mp3: 'MP3 Audio',
    wav: 'WAV Audio',
    aac: 'AAC Audio',
    m4a: 'M4A Audio',
  };

  // 1) Optional user-selected folder picker (File System Access API on supporting browsers)
  const winPicker = (
    window as unknown as {
      showSaveFilePicker?: (opts: {
        suggestedName: string;
        types: { description: string; accept: Record<string, string[]> }[];
      }) => Promise<{
        createWritable: () => Promise<{
          write: (data: Blob) => Promise<void>;
          close: () => Promise<void>;
        }>;
      }>;
    }
  ).showSaveFilePicker;

  if (options?.pickFolder && typeof winPicker === 'function') {
    try {
      const handle = await winPicker({
        suggestedName: filename,
        types: [
          {
            description: descriptionMap[ext],
            accept: { [mime]: [`.${ext}`] },
          },
        ],
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return 'folder';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to standard download
    }
  }

  // 2) Android native Downloads bridge
  const native = (
    window as unknown as {
      AndroidNative?: {
        saveBase64File?: (name: string, mimeType: string, dataUrl: string) => boolean;
      };
    }
  ).AndroidNative;

  if (native && typeof native.saveBase64File === 'function') {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Read failed'));
      reader.onerror = () => reject(reader.error || new Error('File read error'));
      reader.readAsDataURL(blob);
    });
    const ok = native.saveBase64File(filename, mime, dataUrl);
    if (ok) return 'android';
  }

  // 3) Standard browser Downloads fallback
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'downloads';
}

export async function shareAudioRecording(
  blob: Blob,
  filename: string,
  title: string
): Promise<'shared' | 'unsupported' | 'cancelled'> {
  const mime = getMimeForExt(getExtFromFilename(filename));
  const file = new File([blob], filename, { type: mime });

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    const shareData: ShareData = {
      title,
      text: `Voice recording: ${title}`,
      files: [file],
    };
    const canShareFiles =
      typeof navigator.canShare !== 'function' || navigator.canShare({ files: [file] });

    if (canShareFiles) {
      try {
        await navigator.share(shareData);
        return 'shared';
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return 'cancelled';
        }
        throw err;
      }
    }
  }

  return 'unsupported';
}
