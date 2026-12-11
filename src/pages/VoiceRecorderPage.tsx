import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AudioWaveform,
  Check,
  Download,
  FolderOpen,
  Mic,
  MicOff,
  MoreHorizontal,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  RotateCw,
  Share2,
  ShieldCheck,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  Wand2,
  X,
} from 'lucide-react';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';
import { dbService } from '../services/db';
import { voiceRecorderDbService } from '../services/voiceRecorderDb';
import { VoiceRecordingRecord } from '../types/app';
import {
  getNativePermissionsStatus,
  NativePermissionsStatus,
  openNativeAppPermissionsSettings,
  requestNativeMicrophonePermission,
} from '../utils/androidBridge';
import {
  applyOfflineNoiseReduction,
  createLiveRecordingChain,
  encodeAudioBlobToAac,
  encodeAudioBlobToM4a,
  encodeAudioBlobToMp3,
  encodeAudioBlobToWav,
  extractWaveformPeaks,
  LiveRecordingChain,
  pickBestRecorderMimeType,
  requestMicrophoneStream,
  sanitizeAudioFileName,
  saveAudioToDevice,
  shareAudioRecording,
  VoiceExportFormat,
} from '../utils/voiceAudioProcessor';

type RecorderStatus = 'idle' | 'requesting' | 'recording' | 'paused' | 'saving';

const TICK_COUNT = 96;
const WAVE_BAR_COUNT = 48;

function formatTimerClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const totalSec = Math.floor(seconds);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatRecordDate(ts: number): string {
  try {
    return new Date(ts).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export const VoiceRecorderPage: React.FC = () => {
  const [recordings, setRecordings] = useState<VoiceRecordingRecord[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Live Recording State
  const [recorderStatus, setRecorderStatus] = useState<RecorderStatus>('idle');
  const [noiseReductionOn, setNoiseReductionOn] = useState<boolean>(true);
  const [recordElapsedSec, setRecordElapsedSec] = useState<number>(0);
  const [liveWaveBars, setLiveWaveBars] = useState<number[]>(() =>
    Array.from({ length: WAVE_BAR_COUNT }, () => 0.12)
  );
  const [micPermissionState, setMicPermissionState] = useState<
    'prompt' | 'granted' | 'denied' | 'unknown'
  >('unknown');
  const [micError, setMicError] = useState<string | null>(null);

  // Playback State
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [playbackTime, setPlaybackTime] = useState<number>(0);
  const [playbackDuration, setPlaybackDuration] = useState<number>(0);

  // Processing / Export / Modals
  const [cleaningIds, setCleaningIds] = useState<Record<string, boolean>>({});
  const [exportBusyKey, setExportBusyKey] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<{
    type: 'success' | 'info' | 'error';
    message: string;
  } | null>(null);
  const [menuRecordingId, setMenuRecordingId] = useState<string | null>(null);
  const [renameTargetId, setRenameTargetId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState<string>('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Refs for Web Audio & MediaRecorder lifecycle
  const micStreamRef = useRef<MediaStream | null>(null);
  const liveChainRef = useRef<LiveRecordingChain | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<number | null>(null);
  const accumulatedMsRef = useRef<number>(0);
  const segmentStartMsRef = useRef<number>(0);
  const waveRafRef = useRef<number>(0);
  const discardOnStopRef = useRef<boolean>(false);

  // Audio playback element & blob URL cache
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioObjectUrlRef = useRef<string | null>(null);
  const activeVersionLoadedRef = useRef<{ id: string; version: 'original' | 'cleaned' } | null>(null);

  const menuRecording = useMemo(
    () => recordings.find((r) => r.id === menuRecordingId) || null,
    [recordings, menuRecordingId]
  );

  // Hardware/Browser back button closes sheets cleanly
  useRegisterBackHandler(Boolean(menuRecordingId), () => setMenuRecordingId(null));
  useRegisterBackHandler(Boolean(renameTargetId), () => setRenameTargetId(null));
  useRegisterBackHandler(Boolean(confirmDeleteId), () => setConfirmDeleteId(null));

  const showToast = useCallback((type: 'success' | 'info' | 'error', message: string) => {
    setStatusNotice({ type, message });
  }, []);

  useEffect(() => {
    if (!statusNotice) return;
    const t = window.setTimeout(() => setStatusNotice(null), 4200);
    return () => window.clearTimeout(t);
  }, [statusNotice]);

  // Sync microphone permission status from Android native bridge & browser Permissions API
  useEffect(() => {
    let mounted = true;
    const syncNativeMic = () => {
      const nativeStatus = getNativePermissionsStatus();
      if (nativeStatus?.isNative && mounted) {
        if (nativeStatus.microphone) {
          setMicPermissionState('granted');
          setMicError(null);
        } else {
          setMicPermissionState((prev) => (prev === 'denied' ? 'denied' : 'prompt'));
        }
      }
    };
    syncNativeMic();

    const onNativeResult = (ev: CustomEvent<NativePermissionsStatus>) => {
      if (!mounted || !ev?.detail?.isNative) return;
      if (ev.detail.microphone) {
        setMicPermissionState('granted');
        setMicError(null);
      }
    };
    window.addEventListener('aio-native-permissions-result', onNativeResult as EventListener);
    window.addEventListener('focus', syncNativeMic);
    document.addEventListener('visibilitychange', syncNativeMic);

    if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'microphone' as PermissionName })
        .then((permStatus) => {
          if (!mounted) return;
          const nativeStatus = getNativePermissionsStatus();
          if (!nativeStatus?.isNative || nativeStatus.microphone) {
            setMicPermissionState(permStatus.state);
          }
          permStatus.onchange = () => {
            setMicPermissionState(permStatus.state);
          };
        })
        .catch(() => {});
    }

    return () => {
      mounted = false;
      window.removeEventListener('aio-native-permissions-result', onNativeResult as EventListener);
      window.removeEventListener('focus', syncNativeMic);
      document.removeEventListener('visibilitychange', syncNativeMic);
    };
  }, []);

  // Load saved recordings from IndexedDB
  const loadRecordings = useCallback(async () => {
    try {
      const list = await voiceRecorderDbService.getAllRecordings();
      setRecordings(list);
      setSelectedId((prev) => {
        if (prev && list.some((r) => r.id === prev)) return prev;
        return list[0]?.id ?? null;
      });
    } catch {
      showToast('error', 'Could not load saved voice recordings from device storage.');
    }
  }, [showToast]);

  useEffect(() => {
    void loadRecordings();
  }, [loadRecordings]);

  // Create persistent audio element for saved recording playback
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audioElRef.current = audio;

    const handleTimeUpdate = () => {
      setPlaybackTime(audio.currentTime || 0);
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setPlaybackDuration(audio.duration);
      }
    };
    const handlePlay = () => setIsAudioPlaying(true);
    const handlePause = () => setIsAudioPlaying(false);
    const handleEnded = () => {
      setIsAudioPlaying(false);
      setPlaybackTime(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      if (audioObjectUrlRef.current) {
        URL.revokeObjectURL(audioObjectUrlRef.current);
        audioObjectUrlRef.current = null;
      }
    };
  }, []);

  // Cleanup active recording resources if user navigates away
  const cleanupRecordingHardware = useCallback(async () => {
    if (recordTimerRef.current !== null) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (waveRafRef.current) {
      window.cancelAnimationFrame(waveRafRef.current);
      waveRafRef.current = 0;
    }
    if (liveChainRef.current) {
      await liveChainRef.current.cleanup().catch(() => {});
      liveChainRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {
          // ignore
        }
      });
      micStreamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        discardOnStopRef.current = true;
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      void cleanupRecordingHardware();
    };
  }, [cleanupRecordingHardware]);

  // Update live DSP chain when toggling Noise Reduction during active recording
  const handleToggleNoiseReduction = (next: boolean) => {
    setNoiseReductionOn(next);
    if (liveChainRef.current) {
      liveChainRef.current.setNoiseReduction(next);
      showToast(
        'info',
        next
          ? 'Noise Reduction ON — suppressing fan, wind & background hiss.'
          : 'Noise Reduction OFF — capturing natural raw microphone audio.'
      );
    }
  };

  // Stop any playing memo before recording
  const stopAudioPlayback = useCallback(() => {
    const audio = audioElRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    setIsAudioPlaying(false);
  }, []);

  // Load or toggle playback of a recording
  const playOrToggleRecording = useCallback(
    async (rec: VoiceRecordingRecord, forceRestart = false, seekOffsetSec?: number) => {
      if (recorderStatus === 'recording' || recorderStatus === 'paused') {
        showToast('info', 'Stop or finish your active recording before playing memos.');
        return;
      }

      const audio = audioElRef.current;
      if (!audio) return;

      const activeBlob =
        rec.activeVersion === 'cleaned' && rec.cleanedBlob ? rec.cleanedBlob : rec.originalBlob;

      const needsReload =
        forceRestart ||
        activeVersionLoadedRef.current?.id !== rec.id ||
        activeVersionLoadedRef.current?.version !== rec.activeVersion;

      setSelectedId(rec.id);
      setPlayingId(rec.id);

      if (needsReload) {
        if (audioObjectUrlRef.current) {
          URL.revokeObjectURL(audioObjectUrlRef.current);
        }
        const url = URL.createObjectURL(activeBlob);
        audioObjectUrlRef.current = url;
        activeVersionLoadedRef.current = { id: rec.id, version: rec.activeVersion };
        audio.src = url;
        setPlaybackDuration(rec.duration || 0);
        if (typeof seekOffsetSec === 'number') {
          audio.currentTime = Math.max(0, seekOffsetSec);
          setPlaybackTime(Math.max(0, seekOffsetSec));
        } else {
          setPlaybackTime(0);
        }
        try {
          await audio.play();
        } catch {
          showToast('error', 'Tap Play again to start audio playback.');
        }
        return;
      }

      if (typeof seekOffsetSec === 'number') {
        audio.currentTime = Math.max(0, Math.min(audio.duration || rec.duration, seekOffsetSec));
        setPlaybackTime(audio.currentTime);
        if (audio.paused) {
          await audio.play().catch(() => {});
        }
        return;
      }

      if (audio.paused) {
        await audio.play().catch(() => {
          showToast('error', 'Playback could not start on this device.');
        });
      } else {
        audio.pause();
      }
    },
    [recorderStatus, showToast]
  );

  // Select a recording card without auto-playing (loads metadata cleanly)
  const handleSelectRecordingCard = (rec: VoiceRecordingRecord) => {
    if (recorderStatus === 'recording' || recorderStatus === 'paused') return;
    if (selectedId === rec.id) return;
    stopAudioPlayback();
    setSelectedId(rec.id);
    setPlayingId(rec.id);
    setPlaybackTime(0);
    setPlaybackDuration(rec.duration || 0);
    activeVersionLoadedRef.current = null;
  };

  // Request microphone permission cleanly without starting recording immediately
  const handleAllowMicPermission = async () => {
    setMicError(null);
    const nativeStatus = getNativePermissionsStatus();
    if (nativeStatus?.isNative && !nativeStatus.microphone) {
      const res = await requestNativeMicrophonePermission();
      if (!res?.microphone) {
        setMicPermissionState('denied');
        setMicError(
          'Microphone permission is required for Voice Recorder Pro. Enable Microphone in App Settings or allow the prompt.'
        );
        return;
      }
    }

    try {
      const probeStream = await requestMicrophoneStream(noiseReductionOn);
      probeStream.getTracks().forEach((t) => t.stop());
      setMicPermissionState('granted');
      setMicError(null);
      showToast('success', 'Microphone permission allowed! Tap the red mic button to record.');
    } catch (err) {
      const domErr = err as DOMException | Error;
      if (domErr?.name === 'NotAllowedError' || domErr?.name === 'PermissionDeniedError') {
        setMicPermissionState('denied');
        setMicError(
          'Microphone permission was denied. Please allow microphone access in your browser or Android App Settings.'
        );
      } else if (domErr?.name === 'NotFoundError' || domErr?.name === 'DevicesNotFoundError') {
        setMicError('No microphone device was detected on this device.');
      } else {
        setMicError(domErr?.message || 'Unable to access the microphone right now.');
      }
    }
  };

  // Start Recording
  const handleStartRecording = async () => {
    if (recorderStatus !== 'idle') return;
    stopAudioPlayback();
    setMicError(null);
    setRecorderStatus('requesting');

    try {
      const nativeStatus = getNativePermissionsStatus();
      if (nativeStatus?.isNative && !nativeStatus.microphone) {
        const res = await requestNativeMicrophonePermission();
        if (!res?.microphone) {
          throw new DOMException('Microphone permission denied', 'NotAllowedError');
        }
      }

      const stream = await requestMicrophoneStream(noiseReductionOn);
      setMicPermissionState('granted');
      micStreamRef.current = stream;

      const chain = createLiveRecordingChain(stream, noiseReductionOn);
      liveChainRef.current = chain;

      const preferredMime = pickBestRecorderMimeType();
      const recorder = preferredMime
        ? new MediaRecorder(chain.outputStream, {
            mimeType: preferredMime,
            audioBitsPerSecond: 128000,
          })
        : new MediaRecorder(chain.outputStream);

      recordedChunksRef.current = [];
      discardOnStopRef.current = false;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          recordedChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        const shouldDiscard = discardOnStopRef.current;
        const mime = recorder.mimeType || preferredMime || 'audio/webm';
        const finalDurationSec = Math.max(
          0.5,
          (accumulatedMsRef.current +
            (segmentStartMsRef.current > 0 ? Date.now() - segmentStartMsRef.current : 0)) /
            1000
        );
        const chunks = recordedChunksRef.current.slice();
        recordedChunksRef.current = [];

        await cleanupRecordingHardware();
        setLiveWaveBars(Array.from({ length: WAVE_BAR_COUNT }, () => 0.12));

        if (shouldDiscard || chunks.length === 0) {
          setRecorderStatus('idle');
          setRecordElapsedSec(0);
          return;
        }

        setRecorderStatus('saving');
        try {
          const rawBlob = new Blob(chunks, { type: mime });
          const peaks = await extractWaveformPeaks(rawBlob, WAVE_BAR_COUNT);
          const count = recordings.length + 1;
          const now = Date.now();
          const newRec: VoiceRecordingRecord = {
            id: `voice_${now}_${Math.random().toString(36).slice(2, 7)}`,
            title: `Voice Memo ${count}`,
            createdAt: now,
            updatedAt: now,
            duration: Math.round(finalDurationSec * 10) / 10,
            originalBlob: rawBlob,
            cleanedBlob: null,
            noiseReducedOnRecord: noiseReductionOn,
            activeVersion: 'original',
            waveformPeaks: peaks,
          };

          await voiceRecorderDbService.saveRecording(newRec);
          await dbService.logActivity({
            type: 'voice',
            title: `Recorded "${newRec.title}"`,
            detail: noiseReductionOn ? 'Saved with Noise Reduction' : 'Saved original audio',
          });
          setRecordings((prev) => [newRec, ...prev]);
          setSelectedId(newRec.id);
          setPlayingId(newRec.id);
          setPlaybackTime(0);
          setPlaybackDuration(newRec.duration);
          activeVersionLoadedRef.current = null;
          showToast('success', `"${newRec.title}" saved offline.`);
        } catch {
          showToast('error', 'Failed to save recording to device storage.');
        } finally {
          setRecorderStatus('idle');
          setRecordElapsedSec(0);
        }
      };

      mediaRecorderRef.current = recorder;
      accumulatedMsRef.current = 0;
      segmentStartMsRef.current = Date.now();
      setRecordElapsedSec(0);

      recorder.start(250);
      setRecorderStatus('recording');

      // Live timer loop
      recordTimerRef.current = window.setInterval(() => {
        if (segmentStartMsRef.current > 0) {
          const totalMs = accumulatedMsRef.current + (Date.now() - segmentStartMsRef.current);
          setRecordElapsedSec(totalMs / 1000);
        }
      }, 100);

      // Live waveform visualizer loop
      const freqData = new Uint8Array(chain.analyser.frequencyBinCount);
      const drawWave = () => {
        if (!liveChainRef.current) return;
        chain.analyser.getByteFrequencyData(freqData);
        const nextBars: number[] = [];
        const usableBins = Math.max(WAVE_BAR_COUNT, Math.floor(freqData.length * 0.72));
        const step = Math.max(1, Math.floor(usableBins / WAVE_BAR_COUNT));
        for (let i = 0; i < WAVE_BAR_COUNT; i += 1) {
          let sum = 0;
          for (let j = 0; j < step; j += 1) {
            sum += freqData[Math.min(freqData.length - 1, i * step + j)] || 0;
          }
          const avg = sum / (step * 255);
          nextBars.push(Math.max(0.1, Math.min(1, avg * 1.45)));
        }
        setLiveWaveBars(nextBars);
        waveRafRef.current = window.requestAnimationFrame(drawWave);
      };
      waveRafRef.current = window.requestAnimationFrame(drawWave);
    } catch (err) {
      await cleanupRecordingHardware();
      setRecorderStatus('idle');
      const domErr = err as DOMException | Error;
      if (domErr?.name === 'NotAllowedError' || domErr?.name === 'PermissionDeniedError') {
        setMicPermissionState('denied');
        setMicError(
          'Microphone permission was denied. Please allow microphone access in your browser or Android App Settings and try again.'
        );
      } else if (domErr?.name === 'NotFoundError' || domErr?.name === 'DevicesNotFoundError') {
        setMicError('No microphone device was detected. Connect a microphone and try again.');
      } else {
        setMicError(domErr?.message || 'Unable to access the microphone right now.');
      }
    }
  };

  const handlePauseRecording = () => {
    const rec = mediaRecorderRef.current;
    if (!rec || rec.state !== 'recording') return;
    if (segmentStartMsRef.current > 0) {
      accumulatedMsRef.current += Date.now() - segmentStartMsRef.current;
      segmentStartMsRef.current = 0;
    }
    setRecordElapsedSec(accumulatedMsRef.current / 1000);
    rec.pause();
    setRecorderStatus('paused');
  };

  const handleResumeRecording = () => {
    const rec = mediaRecorderRef.current;
    if (!rec || rec.state !== 'paused') return;
    segmentStartMsRef.current = Date.now();
    rec.resume();
    setRecorderStatus('recording');
  };

  const handleStopAndSaveRecording = () => {
    const rec = mediaRecorderRef.current;
    if (!rec || rec.state === 'inactive') return;
    discardOnStopRef.current = false;
    rec.stop();
  };

  const handleCancelRecording = () => {
    const rec = mediaRecorderRef.current;
    if (!rec || rec.state === 'inactive') return;
    discardOnStopRef.current = true;
    rec.stop();
    showToast('info', 'Recording discarded.');
  };

  // Skip -10s / +10s
  const handleSkipSeconds = (delta: number) => {
    if (recorderStatus === 'recording' || recorderStatus === 'paused') return;
    const focused = selectedRecording;
    if (!focused) return;
    const audio = audioElRef.current;
    const baseTime = playingId === focused.id && audio ? audio.currentTime : playbackTime;
    const dur = playingId === focused.id && playbackDuration > 0 ? playbackDuration : focused.duration;
    const target = Math.max(0, Math.min(dur, baseTime + delta));
    void playOrToggleRecording(focused, false, target);
  };

  // Post-Recording Offline Noise Reduction
  const handleCleanRecording = async (rec: VoiceRecordingRecord) => {
    if (cleaningIds[rec.id]) return;
    setCleaningIds((prev) => ({ ...prev, [rec.id]: true }));
    try {
      const cleanedBlob = await applyOfflineNoiseReduction(rec.originalBlob);
      const cleanedPeaks = await extractWaveformPeaks(cleanedBlob, WAVE_BAR_COUNT);
      const updated = await voiceRecorderDbService.updateRecording(rec.id, {
        cleanedBlob,
        activeVersion: 'cleaned',
        waveformPeaks: cleanedPeaks,
      });
      if (updated) {
        setRecordings((prev) => prev.map((item) => (item.id === rec.id ? updated : item)));
        if (playingId === rec.id) {
          const audio = audioElRef.current;
          const wasPlaying = Boolean(audio && !audio.paused);
          const curTime = audio?.currentTime || 0;
          activeVersionLoadedRef.current = null;
          if (wasPlaying) {
            await playOrToggleRecording(updated, true, curTime);
          }
        }
        showToast('success', `Noise reduction applied to "${rec.title}". Switch between Original & Cleaned anytime.`);
      }
    } catch {
      showToast('error', 'Could not clean audio on this recording.');
    } finally {
      setCleaningIds((prev) => {
        const next = { ...prev };
        delete next[rec.id];
        return next;
      });
    }
  };

  // Compare Original vs Cleaned seamlessly
  const handleSwitchVersion = async (rec: VoiceRecordingRecord, version: 'original' | 'cleaned') => {
    if (version === 'cleaned' && !rec.cleanedBlob) {
      await handleCleanRecording(rec);
      return;
    }
    if (rec.activeVersion === version) return;

    const updated = await voiceRecorderDbService.updateRecording(rec.id, {
      activeVersion: version,
    });
    if (!updated) return;

    setRecordings((prev) => prev.map((item) => (item.id === rec.id ? updated : item)));

    if (playingId === rec.id && audioElRef.current) {
      const wasPlaying = !audioElRef.current.paused;
      const resumeAt = audioElRef.current.currentTime || 0;
      activeVersionLoadedRef.current = null;
      if (wasPlaying) {
        await playOrToggleRecording(updated, true, resumeAt);
      } else {
        const url = URL.createObjectURL(
          version === 'cleaned' && updated.cleanedBlob ? updated.cleanedBlob : updated.originalBlob
        );
        if (audioObjectUrlRef.current) URL.revokeObjectURL(audioObjectUrlRef.current);
        audioObjectUrlRef.current = url;
        audioElRef.current.src = url;
        audioElRef.current.currentTime = resumeAt;
        activeVersionLoadedRef.current = { id: updated.id, version };
      }
    }
  };

  // Rename Recording
  const handleOpenRename = (rec: VoiceRecordingRecord) => {
    setMenuRecordingId(null);
    setRenameTargetId(rec.id);
    setRenameDraft(rec.title);
  };

  const handleSaveRename = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!renameTargetId) return;
    const clean = renameDraft.trim();
    if (!clean) return;
    const updated = await voiceRecorderDbService.updateRecording(renameTargetId, { title: clean });
    if (updated) {
      setRecordings((prev) => prev.map((r) => (r.id === renameTargetId ? updated : r)));
      showToast('success', `Renamed to "${clean}".`);
    }
    setRenameTargetId(null);
  };

  // Delete Recording
  const handleDeleteRecording = async (id: string) => {
    if (playingId === id) {
      stopAudioPlayback();
      setPlayingId(null);
      setPlaybackTime(0);
    }
    await voiceRecorderDbService.deleteRecording(id);
    setRecordings((prev) => {
      const next = prev.filter((r) => r.id !== id);
      if (selectedId === id) {
        setSelectedId(next[0]?.id ?? null);
      }
      return next;
    });
    setConfirmDeleteId(null);
    setMenuRecordingId(null);
    showToast('info', 'Recording deleted.');
  };

  const encodeForExportFormat = async (blob: Blob, format: VoiceExportFormat): Promise<Blob> => {
    switch (format) {
      case 'mp3':
        return encodeAudioBlobToMp3(blob, 128);
      case 'aac':
        return encodeAudioBlobToAac(blob, 128_000);
      case 'm4a':
        return encodeAudioBlobToM4a(blob, 128_000);
      case 'wav':
      default:
        return encodeAudioBlobToWav(blob);
    }
  };

  // Export & Download (MP3 / WAV / AAC / M4A / Pick Folder)
  const handleExportRecording = async (
    rec: VoiceRecordingRecord,
    format: VoiceExportFormat,
    pickFolder = false
  ) => {
    const busyKey = `${rec.id}_${format}_${pickFolder ? 'folder' : 'dl'}`;
    setExportBusyKey(busyKey);
    try {
      const activeBlob =
        rec.activeVersion === 'cleaned' && rec.cleanedBlob ? rec.cleanedBlob : rec.originalBlob;
      const versionSuffix = rec.activeVersion === 'cleaned' && rec.cleanedBlob ? '_Cleaned' : '';
      const outBlob = await encodeForExportFormat(activeBlob, format);
      const fileName = sanitizeAudioFileName(`${rec.title}${versionSuffix}`, format);
      const mode = await saveAudioToDevice(outBlob, fileName, { pickFolder });

      if (mode === 'folder') {
        showToast('success', `Saved ${fileName} to selected folder.`);
      } else if (mode === 'android' || mode === 'downloads') {
        showToast('success', `${fileName} saved to Downloads.`);
      }
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : `Could not export ${format.toUpperCase()} right now.`;
      showToast('error', msg);
    } finally {
      setExportBusyKey(null);
    }
  };

  // Native Share
  const handleShareRecording = async (
    rec: VoiceRecordingRecord,
    format: VoiceExportFormat = 'mp3'
  ) => {
    const busyKey = `${rec.id}_share`;
    setExportBusyKey(busyKey);
    try {
      const activeBlob =
        rec.activeVersion === 'cleaned' && rec.cleanedBlob ? rec.cleanedBlob : rec.originalBlob;
      const outBlob = await encodeForExportFormat(activeBlob, format);
      const fileName = sanitizeAudioFileName(rec.title, format);
      const result = await shareAudioRecording(outBlob, fileName, rec.title);
      if (result === 'shared') {
        showToast('success', `Shared "${rec.title}".`);
      } else if (result === 'unsupported') {
        await saveAudioToDevice(outBlob, fileName);
        showToast(
          'info',
          'Direct file sharing is not supported in this browser — file downloaded so you can share it from Downloads.'
        );
      }
    } catch {
      showToast('error', 'Unable to share this recording on the current device.');
    } finally {
      setExportBusyKey(null);
    }
  };

  const selectedRecording = useMemo(
    () => recordings.find((r) => r.id === selectedId) || recordings[0] || null,
    [recordings, selectedId]
  );

  const stackedBehindRecordings = useMemo(() => {
    if (!selectedRecording) return [];
    return recordings.filter((r) => r.id !== selectedRecording.id).slice(0, 2);
  }, [recordings, selectedRecording]);

  const isActivelyRecording = recorderStatus === 'recording' || recorderStatus === 'paused';

  const dialProgressRatio = useMemo(() => {
    if (isActivelyRecording) return 1;
    if (!selectedRecording) return 0;
    if (playingId !== selectedRecording.id) return 0;
    const total = playbackDuration > 0 ? playbackDuration : selectedRecording.duration;
    if (!total) return 0;
    return Math.max(0, Math.min(1, playbackTime / total));
  }, [isActivelyRecording, selectedRecording, playingId, playbackDuration, playbackTime]);

  const dialDisplayTimer = useMemo(() => {
    if (isActivelyRecording) {
      return formatTimerClock(recordElapsedSec);
    }
    if (selectedRecording) {
      if (playingId === selectedRecording.id && playbackTime > 0) {
        return formatTimerClock(playbackTime);
      }
      return formatTimerClock(selectedRecording.duration);
    }
    return '00:00';
  }, [isActivelyRecording, recordElapsedSec, selectedRecording, playingId, playbackTime]);

  const supportsFolderPicker =
    typeof window !== 'undefined' &&
    typeof (window as unknown as { showSaveFilePicker?: unknown }).showSaveFilePicker === 'function';

  // Radial SVG tick coordinates computed once cleanly
  const radialTicks = useMemo(() => {
    const cx = 160;
    const cy = 160;
    return Array.from({ length: TICK_COUNT }, (_, idx) => {
      const deg = (idx / TICK_COUNT) * 360 - 90;
      const rad = (deg * Math.PI) / 180;
      const isMajor = idx % 8 === 0;
      const outerR = 152;
      const innerR = isMajor ? 136 : 141;
      return {
        idx,
        rad,
        x1: cx + Math.cos(rad) * innerR,
        y1: cy + Math.sin(rad) * innerR,
        x2: cx + Math.cos(rad) * outerR,
        y2: cy + Math.sin(rad) * outerR,
        isMajor,
      };
    });
  }, []);

  return (
    <div className="space-y-6">
      {/* Status Toast Banner */}
      <AnimatePresence>
        {statusNotice && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={`rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold flex items-center justify-between gap-3 border shadow-sm ${
              statusNotice.type === 'error'
                ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-200 border-rose-500/20'
                : statusNotice.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border-emerald-500/25'
                  : 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] border-black/[0.06] dark:border-white/[0.08]'
            }`}
          >
            <span>{statusNotice.message}</span>
            <button
              type="button"
              onClick={() => setStatusNotice(null)}
              aria-label="Dismiss notification"
              className="p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Allow Microphone Prompt Card (Shown when permission is not yet allowed) */}
      {!micError && micPermissionState !== 'granted' && (
        <div className="mx-auto max-w-[440px] rounded-3xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] p-4 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-2xl bg-[#FF3B1D]/12 text-[#FF3B1D] flex items-center justify-center shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
                Microphone Permission
              </p>
              <p className="text-[11px] text-[#646A63] dark:text-[#9BA399] truncate">
                {micPermissionState === 'denied'
                  ? 'Blocked — tap Allow or App Settings'
                  : 'Allow mic access to record voice memos'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {Boolean(getNativePermissionsStatus()?.isNative) && micPermissionState === 'denied' && (
              <button
                type="button"
                onClick={() => openNativeAppPermissionsSettings()}
                className="min-h-[36px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3]"
              >
                App Settings
              </button>
            )}
            <button
              type="button"
              onClick={() => void handleAllowMicPermission()}
              className="min-h-[36px] px-3.5 rounded-xl bg-[#FF3B1D] text-white text-xs font-bold hover:bg-[#E83215] transition active:scale-95"
            >
              Allow Mic
            </button>
          </div>
        </div>
      )}

      {/* Microphone Permission Error Banner */}
      {micError && (
        <div className="rounded-3xl bg-rose-50 dark:bg-rose-950/40 border border-rose-500/25 p-4 flex items-start gap-3">
          <div className="h-10 w-10 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-300 flex items-center justify-center shrink-0">
            <MicOff className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-extrabold text-rose-800 dark:text-rose-200">
              Microphone Access Required
            </h2>
            <p className="mt-0.5 text-xs text-rose-700/90 dark:text-rose-200/80">{micError}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setMicError(null);
                  void handleAllowMicPermission();
                }}
                className="min-h-[36px] px-3.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition"
              >
                Allow Microphone
              </button>
              {Boolean(getNativePermissionsStatus()?.isNative) && (
                <button
                  type="button"
                  onClick={() => openNativeAppPermissionsSettings()}
                  className="min-h-[36px] px-3.5 rounded-xl bg-white dark:bg-[#151815] text-xs font-bold text-rose-700 dark:text-rose-200 border border-rose-500/20"
                >
                  Open App Settings
                </button>
              )}
              <button
                type="button"
                onClick={() => setMicError(null)}
                className="min-h-[36px] px-3 rounded-xl bg-white/80 dark:bg-black/30 text-xs font-semibold text-rose-800 dark:text-rose-200"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SWISS ARCHITECTURAL STUDIO CONSOLE (Matches Reference Image) ==================== */}
      <section className="mx-auto max-w-[440px] rounded-[36px] bg-[#FAFBF9] dark:bg-[#121512] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden">
        {/* Top Stacked Headline & Live Noise Reduction Toggle */}
        <div className="px-6 pt-6 pb-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#646A63] dark:text-[#9BA399]">
                Voice Recorder Pro · Offline
              </p>
              <h1 className="mt-0.5 text-[34px] sm:text-[38px] font-black uppercase leading-[0.92] tracking-[-0.04em] text-[#111311] dark:text-[#F4F6F3]">
                VOICE
                <br />
                MEMOS
              </h1>
            </div>

            {/* Live Noise Reduction ON/OFF Switch */}
            <button
              type="button"
              onClick={() => handleToggleNoiseReduction(!noiseReductionOn)}
              aria-pressed={noiseReductionOn}
              className={`mt-1 px-3 py-2 rounded-2xl border text-left transition active:scale-[0.97] ${
                noiseReductionOn
                  ? 'bg-[#111311] dark:bg-accent-400 text-white dark:text-[#111311] border-[#111311] dark:border-accent-400 shadow-sm'
                  : 'bg-[#EFF1EC] dark:bg-[#1B1F1B] text-[#646A63] dark:text-[#9BA399] border-black/[0.06] dark:border-white/[0.08]'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span className="text-[11px] font-extrabold uppercase tracking-wider">
                  NR {noiseReductionOn ? 'ON' : 'OFF'}
                </span>
              </div>
              <p
                className={`text-[9px] font-medium mt-0.5 ${
                  noiseReductionOn
                    ? 'text-white/75 dark:text-[#111311]/75'
                    : 'text-[#7A8078] dark:text-[#848C82]'
                }`}
              >
                {noiseReductionOn ? 'Voice Clarity' : 'Raw Mic'}
              </p>
            </button>
          </div>
        </div>

        {/* Center Hero Circular Precision Dial + Stacked Preview Cards */}
        <div className="relative px-4 pt-3 pb-4 flex flex-col items-center">
          {/* Primary Circular Dial Card */}
          <motion.div
            layout
            className="relative z-20 w-[292px] h-[292px] sm:w-[310px] sm:h-[310px] rounded-full bg-white dark:bg-[#191D19] shadow-[0_18px_46px_rgba(0,0,0,0.09)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.55)] border border-black/[0.05] dark:border-white/[0.07] flex items-center justify-center"
          >
            {/* Radial Tick Mark Ring */}
            <svg
              viewBox="0 0 320 320"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {radialTicks.map((tick) => {
                const waveSample =
                  liveWaveBars[Math.floor((tick.idx / TICK_COUNT) * WAVE_BAR_COUNT)] || 0.12;
                const liveActive = isActivelyRecording && waveSample > 0.24;
                const progressActive =
                  !isActivelyRecording && tick.idx / TICK_COUNT <= dialProgressRatio && dialProgressRatio > 0;

                // Extend radial ticks dynamically when recording live audio
                const cx = 160;
                const cy = 160;
                const dynamicInner = isActivelyRecording
                  ? 144 - waveSample * 16
                  : progressActive
                    ? 135
                    : tick.isMajor
                      ? 138
                      : 142;
                const x1 = cx + Math.cos(tick.rad) * dynamicInner;
                const y1 = cy + Math.sin(tick.rad) * dynamicInner;

                let strokeClass = 'stroke-[#D7DBD4] dark:stroke-[#2D332D]';
                if (liveActive) {
                  strokeClass = 'stroke-[#FF3B1D]';
                } else if (progressActive) {
                  strokeClass = 'stroke-[#111311] dark:stroke-accent-400';
                }

                return (
                  <line
                    key={tick.idx}
                    x1={x1}
                    y1={y1}
                    x2={tick.x2}
                    y2={tick.y2}
                    strokeWidth={progressActive || liveActive ? 2 : 1.35}
                    strokeLinecap="round"
                    className={`${strokeClass} transition-colors duration-100`}
                  />
                );
              })}
            </svg>

            {/* Inner Dial Controls */}
            <div className="relative z-10 w-[212px] flex flex-col items-center text-center px-2">
              {/* Top Recording Title */}
              <div className="min-h-[42px] flex flex-col items-center justify-center">
                <p className="text-[15px] font-extrabold leading-tight text-[#111311] dark:text-[#F4F6F3] line-clamp-2">
                  {isActivelyRecording
                    ? recorderStatus === 'paused'
                      ? 'Recording Paused'
                      : 'New Recording'
                    : selectedRecording
                      ? selectedRecording.title
                      : 'Ready to Record'}
                </p>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#646A63] dark:text-[#9BA399]">
                  {isActivelyRecording
                    ? noiseReductionOn
                      ? 'Noise Reduction Active'
                      : 'Raw Mic Capture'
                    : selectedRecording
                      ? selectedRecording.activeVersion === 'cleaned' && selectedRecording.cleanedBlob
                        ? 'Cleaned Audio'
                        : selectedRecording.noiseReducedOnRecord
                          ? 'Recorded w/ NR'
                          : 'Original Audio'
                      : micPermissionState === 'denied'
                        ? 'Mic Permission Blocked'
                        : 'Tap Red Mic Below'}
                </span>
              </div>

              {/* Center Transport Row: ↺10  —  Play/Pause  —  10↻ */}
              <div className="mt-3 flex items-center justify-center gap-5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  disabled={isActivelyRecording || !selectedRecording}
                  onClick={() => handleSkipSeconds(-10)}
                  aria-label="Rewind 10 seconds"
                  className="relative h-10 w-10 rounded-full flex items-center justify-center text-[#3D423C] dark:text-[#C5CCC3] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] disabled:opacity-30 transition"
                >
                  <RotateCcw className="h-6 w-6 stroke-[1.75]" />
                  <span className="absolute text-[9px] font-black tracking-tighter mt-0.5">10</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  onClick={() => {
                    if (recorderStatus === 'recording') {
                      handlePauseRecording();
                    } else if (recorderStatus === 'paused') {
                      handleResumeRecording();
                    } else if (selectedRecording) {
                      void playOrToggleRecording(selectedRecording);
                    } else {
                      void handleStartRecording();
                    }
                  }}
                  aria-label={
                    recorderStatus === 'recording'
                      ? 'Pause recording'
                      : recorderStatus === 'paused'
                        ? 'Resume recording'
                        : selectedRecording && playingId === selectedRecording.id && isAudioPlaying
                          ? 'Pause memo playback'
                          : selectedRecording
                            ? 'Play memo'
                            : 'Start recording'
                  }
                  className="h-[68px] w-[68px] rounded-full bg-[#111311] dark:bg-[#F4F6F3] text-white dark:text-[#111311] flex items-center justify-center shadow-[0_12px_26px_rgba(17,19,17,0.3)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
                >
                  {recorderStatus === 'recording' ||
                  (!isActivelyRecording &&
                    selectedRecording &&
                    playingId === selectedRecording.id &&
                    isAudioPlaying) ? (
                    <Pause className="h-7 w-7 fill-current" />
                  ) : (
                    <Play className="h-7 w-7 fill-current ml-0.5" />
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  disabled={isActivelyRecording || !selectedRecording}
                  onClick={() => handleSkipSeconds(10)}
                  aria-label="Forward 10 seconds"
                  className="relative h-10 w-10 rounded-full flex items-center justify-center text-[#3D423C] dark:text-[#C5CCC3] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] disabled:opacity-30 transition"
                >
                  <RotateCw className="h-6 w-6 stroke-[1.75]" />
                  <span className="absolute text-[9px] font-black tracking-tighter mt-0.5">10</span>
                </motion.button>
              </div>

              {/* Tabular Digital Timer */}
              <p className="mt-3 text-base font-bold font-mono-tabular tracking-tight text-[#848A82] dark:text-[#9BA399]">
                {dialDisplayTimer}
              </p>

              {/* More Options (...) Button */}
              <button
                type="button"
                disabled={isActivelyRecording || !selectedRecording}
                onClick={() => {
                  if (selectedRecording) {
                    setMenuRecordingId(selectedRecording.id);
                  }
                }}
                aria-label="Recording options"
                className="mt-1.5 h-8 px-3 rounded-full flex items-center justify-center text-[#111311] dark:text-[#F4F6F3] hover:bg-black/[0.06] dark:hover:bg-white/[0.08] disabled:opacity-25 transition"
              >
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </div>
          </motion.div>

          {/* Stacked Receding Circular Preview Cards (matching reference image depth stack) */}
          {!isActivelyRecording && stackedBehindRecordings.length > 0 && (
            <div className="relative w-full flex flex-col items-center pointer-events-auto">
              {stackedBehindRecordings[0] && (
                <button
                  type="button"
                  onClick={() => handleSelectRecordingCard(stackedBehindRecordings[0])}
                  className="relative z-10 -mt-[156px] w-[248px] h-[220px] rounded-full bg-white/95 dark:bg-[#171B17] border border-black/[0.06] dark:border-white/[0.07] shadow-[0_12px_28px_rgba(0,0,0,0.06)] flex flex-col items-center justify-end pb-5 px-8 text-center hover:border-accent-400/60 transition"
                >
                  <span className="text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate max-w-[155px]">
                    {stackedBehindRecordings[0].title}
                  </span>
                  <span className="text-[10px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                    {formatTimerClock(stackedBehindRecordings[0].duration)}
                  </span>
                </button>
              )}

              {stackedBehindRecordings[1] && (
                <button
                  type="button"
                  onClick={() => handleSelectRecordingCard(stackedBehindRecordings[1])}
                  className="relative z-[5] -mt-[146px] w-[204px] h-[190px] rounded-full bg-white/80 dark:bg-[#151815]/85 border border-black/[0.05] dark:border-white/[0.06] shadow-[0_8px_20px_rgba(0,0,0,0.04)] flex flex-col items-center justify-end pb-4 px-6 text-center hover:border-accent-400/60 transition"
                >
                  <span className="text-[11px] font-bold text-[#646A63] dark:text-[#9BA399] truncate max-w-[130px]">
                    {stackedBehindRecordings[1].title}
                  </span>
                </button>
              )}
            </div>
          )}

          {/* Live / Playback Audio Waveform Bar Strip */}
          <div className="w-full px-3 mt-4">
            <div className="rounded-2xl bg-[#EFF1EC] dark:bg-[#1A1E1A] px-3 py-2.5 flex items-center gap-2.5">
              <AudioWaveform className="h-4 w-4 text-[#646A63] dark:text-[#9BA399] shrink-0" />
              <div className="flex-1 h-8 flex items-center justify-between gap-[2px]">
                {(isActivelyRecording
                  ? liveWaveBars
                  : selectedRecording?.waveformPeaks || liveWaveBars
                ).map((amp, i) => {
                  const pct = Math.max(12, Math.min(100, Math.round(amp * 100)));
                  const isBarPlayed =
                    !isActivelyRecording &&
                    selectedRecording &&
                    playingId === selectedRecording.id &&
                    i / WAVE_BAR_COUNT <= dialProgressRatio;

                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={isActivelyRecording || !selectedRecording}
                      onClick={() => {
                        if (!selectedRecording || isActivelyRecording) return;
                        const dur =
                          playbackDuration > 0 ? playbackDuration : selectedRecording.duration;
                        void playOrToggleRecording(
                          selectedRecording,
                          false,
                          (i / WAVE_BAR_COUNT) * dur
                        );
                      }}
                      aria-label={`Waveform segment ${i + 1}`}
                      className="flex-1 h-full flex items-center justify-center group disabled:cursor-default"
                    >
                      <span
                        className={`w-full rounded-full transition-all duration-100 ${
                          isActivelyRecording
                            ? recorderStatus === 'paused'
                              ? 'bg-amber-500/70'
                              : 'bg-[#FF3B1D]'
                            : isBarPlayed
                              ? 'bg-[#111311] dark:bg-accent-400'
                              : 'bg-[#C4C9C0] dark:bg-[#353B34] group-hover:bg-[#8E948C]'
                        }`}
                        style={{ height: `${pct}%` }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Original vs Cleaned A/B Switcher for Active Memo */}
          {!isActivelyRecording && selectedRecording && (
            <div className="w-full px-3 mt-2.5 flex flex-wrap items-center justify-between gap-2">
              {selectedRecording.cleanedBlob ? (
                <div className="w-full rounded-2xl bg-[#EFF1EC] dark:bg-[#1A1E1A] p-1 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => void handleSwitchVersion(selectedRecording, 'original')}
                    className={`flex-1 min-h-[34px] rounded-xl text-xs font-bold transition ${
                      selectedRecording.activeVersion === 'original'
                        ? 'bg-white dark:bg-[#262B25] text-[#111311] dark:text-[#F4F6F3] shadow-xs'
                        : 'text-[#646A63] dark:text-[#9BA399]'
                    }`}
                  >
                    Original
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSwitchVersion(selectedRecording, 'cleaned')}
                    className={`flex-1 min-h-[34px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${
                      selectedRecording.activeVersion === 'cleaned'
                        ? 'bg-[#111311] dark:bg-accent-400 text-white dark:text-[#111311] shadow-xs'
                        : 'text-[#646A63] dark:text-[#9BA399]'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Cleaned (NR)</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={Boolean(cleaningIds[selectedRecording.id])}
                  onClick={() => void handleCleanRecording(selectedRecording)}
                  className="w-full min-h-[38px] rounded-2xl bg-[#EFF1EC] dark:bg-[#1A1E1A] hover:bg-[#E4E7E0] dark:hover:bg-[#232823] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-2 transition disabled:opacity-60"
                >
                  <Wand2 className="h-3.5 w-3.5 text-[#FF3B1D]" />
                  <span>
                    {cleaningIds[selectedRecording.id]
                      ? 'Removing Background Noise...'
                      : 'Clean Recording (Post-Noise Reduction)'}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Bottom Dark Curved Record Dock (Signature Silhouette from Reference Image) */}
        <div className="relative mt-2 bg-[#0E100E] text-white px-6 pt-5 pb-6 rounded-t-[30px]">
          <div className="flex items-center justify-center gap-6">
            {isActivelyRecording && (
              <motion.button
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                type="button"
                onClick={handleCancelRecording}
                aria-label="Discard recording"
                className="h-12 px-4 rounded-full bg-white/10 hover:bg-white/15 text-xs font-bold text-white/85 inline-flex items-center gap-1.5 transition"
              >
                <Trash2 className="h-4 w-4" />
                <span>Discard</span>
              </motion.button>
            )}

            {/* Central Record / Stop Button inside Dotted Tick Ring */}
            <div className="relative h-[86px] w-[86px] flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className={`absolute inset-0 w-full h-full pointer-events-none ${
                  recorderStatus === 'recording' ? 'animate-spin' : ''
                }`}
                style={{ animationDuration: '14s' }}
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="rgba(255,255,255,0.6)"
                  strokeWidth="2.4"
                  strokeDasharray="2 4.2"
                />
              </svg>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                disabled={recorderStatus === 'requesting' || recorderStatus === 'saving'}
                onClick={() => {
                  if (isActivelyRecording) {
                    handleStopAndSaveRecording();
                  } else {
                    void handleStartRecording();
                  }
                }}
                aria-label={isActivelyRecording ? 'Stop and save recording' : 'Start voice recording'}
                className="relative z-10 h-[66px] w-[66px] rounded-full bg-[#FF3B1D] hover:bg-[#FF4F33] text-white flex items-center justify-center shadow-[0_0_26px_rgba(255,59,29,0.55)] disabled:opacity-60 transition"
              >
                {isActivelyRecording ? (
                  <Square className="h-6 w-6 fill-current rounded-sm" />
                ) : (
                  <Mic className="h-7 w-7" />
                )}
              </motion.button>
            </div>

            {isActivelyRecording && (
              <motion.button
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                type="button"
                onClick={() =>
                  recorderStatus === 'recording' ? handlePauseRecording() : handleResumeRecording()
                }
                aria-label={recorderStatus === 'recording' ? 'Pause recording' : 'Resume recording'}
                className="h-12 px-4 rounded-full bg-white/10 hover:bg-white/15 text-xs font-bold text-white inline-flex items-center gap-1.5 transition"
              >
                {recorderStatus === 'recording' ? (
                  <>
                    <Pause className="h-4 w-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    <span>Resume</span>
                  </>
                )}
              </motion.button>
            )}
          </div>

          <p className="mt-3 text-center text-xs font-medium text-white/65">
            {recorderStatus === 'requesting'
              ? 'Requesting microphone permission...'
              : recorderStatus === 'saving'
                ? 'Saving recording locally...'
                : recorderStatus === 'recording'
                  ? `Recording live (${noiseReductionOn ? 'Noise Reduction ON' : 'Original Audio'}) · Tap red button to save`
                  : recorderStatus === 'paused'
                    ? 'Paused · Tap Resume or Stop to save'
                    : 'Tap to record a new voice memo'}
          </p>
        </div>
      </section>

      {/* ==================== MY RECORDINGS LIBRARY ==================== */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              My Recordings ({recordings.length})
            </h2>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Stored privately offline on your device · Export as MP3, WAV, AAC or M4A
            </p>
          </div>
          {recordings.length > 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#646A63] dark:text-[#9BA399]">
              <Volume2 className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
              <span>100% Offline</span>
            </span>
          )}
        </div>

        {recordings.length === 0 ? (
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-8 text-center">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-[#FF3B1D]/15 text-[#FF3B1D] flex items-center justify-center">
              <Mic className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              No voice recordings yet
            </h3>
            <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399] max-w-sm mx-auto">
              Tap the red microphone button above to record crisp audio with real-time Noise Reduction.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {recordings.map((rec) => {
              const isSelected = selectedRecording?.id === rec.id;
              const isThisPlaying = playingId === rec.id && isAudioPlaying;
              const isCleaning = Boolean(cleaningIds[rec.id]);
              const isBusyExport = exportBusyKey?.startsWith(rec.id);

              return (
                <div
                  key={rec.id}
                  className={`rounded-2xl p-4 border transition ${
                    isSelected
                      ? 'bg-[#FAFBF8] dark:bg-[#1A1E1A] border-[#111311]/20 dark:border-accent-400/40 shadow-sm'
                      : 'bg-[#F4F5F2] dark:bg-[#1B1F1B] border-transparent hover:border-black/[0.08] dark:hover:border-white/[0.1]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Play/Pause Button */}
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => void playOrToggleRecording(rec)}
                      aria-label={isThisPlaying ? `Pause ${rec.title}` : `Play ${rec.title}`}
                      className={`h-11 w-11 rounded-full flex items-center justify-center shrink-0 transition ${
                        isThisPlaying
                          ? 'bg-[#FF3B1D] text-white shadow-md'
                          : 'bg-[#111311] dark:bg-[#F4F6F3] text-white dark:text-[#111311]'
                      }`}
                    >
                      {isThisPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="h-4 w-4 fill-current ml-0.5" />
                      )}
                    </motion.button>

                    {/* Title, Date, Duration & Badges */}
                    <div
                      onClick={() => handleSelectRecordingCard(rec)}
                      className="flex-1 min-w-0 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm sm:text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
                          {rec.title}
                        </h3>
                        {rec.cleanedBlob && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                            {rec.activeVersion === 'cleaned' ? 'Cleaned Active' : 'Cleaned Ready'}
                          </span>
                        )}
                        {rec.noiseReducedOnRecord && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/[0.06] dark:bg-white/[0.1] text-[#646A63] dark:text-[#C5CCC3]">
                            NR Mic
                          </span>
                        )}
                      </div>

                      <p className="mt-0.5 text-xs font-medium text-[#646A63] dark:text-[#9BA399]">
                        {formatRecordDate(rec.createdAt)} ·{' '}
                        <span className="font-mono-tabular font-bold">
                          {formatTimerClock(rec.duration)}
                        </span>
                      </p>
                    </div>

                    {/* Quick Rename & Delete */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleOpenRename(rec)}
                        aria-label={`Rename ${rec.title}`}
                        className="h-9 w-9 rounded-xl flex items-center justify-center text-[#646A63] dark:text-[#9BA399] hover:bg-black/5 dark:hover:bg-white/10 transition"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(rec.id)}
                        aria-label={`Delete ${rec.title}`}
                        className="h-9 w-9 rounded-xl flex items-center justify-center text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Noise Clean / Compare / Export MP3 & WAV / Save / Share Row */}
                  <div className="mt-3 pt-3 border-t border-black/[0.05] dark:border-white/[0.06] flex flex-wrap items-center gap-2">
                    {rec.cleanedBlob ? (
                      <div className="inline-flex rounded-xl bg-black/[0.05] dark:bg-white/[0.07] p-0.5">
                        <button
                          type="button"
                          onClick={() => void handleSwitchVersion(rec, 'original')}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
                            rec.activeVersion === 'original'
                              ? 'bg-white dark:bg-[#282E27] text-[#111311] dark:text-white shadow-xs'
                              : 'text-[#646A63] dark:text-[#9BA399]'
                          }`}
                        >
                          Original
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleSwitchVersion(rec, 'cleaned')}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
                            rec.activeVersion === 'cleaned'
                              ? 'bg-[#111311] dark:bg-accent-400 text-white dark:text-[#111311] shadow-xs'
                              : 'text-[#646A63] dark:text-[#9BA399]'
                          }`}
                        >
                          Cleaned ✨
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isCleaning}
                        onClick={() => void handleCleanRecording(rec)}
                        className="min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-[#FF3B1D]/50 disabled:opacity-60 transition"
                      >
                        <Wand2 className="h-3.5 w-3.5 text-[#FF3B1D]" />
                        <span>{isCleaning ? 'Cleaning...' : 'Clean Noise'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={Boolean(isBusyExport)}
                      onClick={() => void handleExportRecording(rec, 'mp3', false)}
                      className="min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-accent-400 disabled:opacity-55 transition"
                    >
                      <Download className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                      <span>{exportBusyKey === `${rec.id}_mp3_dl` ? 'Encoding...' : 'MP3'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={Boolean(isBusyExport)}
                      onClick={() => void handleExportRecording(rec, 'wav', false)}
                      className="min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-accent-400 disabled:opacity-55 transition"
                    >
                      <Download className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                      <span>{exportBusyKey === `${rec.id}_wav_dl` ? 'Saving...' : 'WAV'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={Boolean(isBusyExport)}
                      onClick={() => void handleExportRecording(rec, 'aac', false)}
                      className="min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-accent-400 disabled:opacity-55 transition"
                    >
                      <Download className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                      <span>{exportBusyKey === `${rec.id}_aac_dl` ? 'Encoding...' : 'AAC'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={Boolean(isBusyExport)}
                      onClick={() => void handleExportRecording(rec, 'm4a', false)}
                      className="min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-accent-400 disabled:opacity-55 transition"
                    >
                      <Download className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                      <span>{exportBusyKey === `${rec.id}_m4a_dl` ? 'Muxing...' : 'M4A'}</span>
                    </button>

                    {supportsFolderPicker && (
                      <button
                        type="button"
                        disabled={Boolean(isBusyExport)}
                        onClick={() => void handleExportRecording(rec, 'mp3', true)}
                        className="min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-accent-400 disabled:opacity-55 transition"
                      >
                        <FolderOpen className="h-3.5 w-3.5" />
                        <span>Folder</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={Boolean(isBusyExport)}
                      onClick={() => void handleShareRecording(rec, 'mp3')}
                      className="min-h-[34px] px-3 rounded-xl bg-[#111311] dark:bg-accent-400 text-[11px] font-bold text-white dark:text-[#111311] inline-flex items-center gap-1.5 hover:opacity-90 disabled:opacity-55 transition ml-auto"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      <span>{exportBusyKey === `${rec.id}_share` ? 'Preparing...' : 'Share'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ==================== DIAL OPTIONS BOTTOM SHEET (...) ==================== */}
      <AnimatePresence>
        {menuRecording && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuRecordingId(null)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-2xl border border-black/[0.06] dark:border-white/10"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="min-w-0">
                  <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
                    {menuRecording.title}
                  </h3>
                  <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                    {formatRecordDate(menuRecording.createdAt)} ·{' '}
                    {formatTimerClock(menuRecording.duration)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuRecordingId(null)}
                  className="h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center justify-center"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenRename(menuRecording)}
                  className="min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-3 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]"
                >
                  <Pencil className="h-4 w-4" />
                  <span>Rename Recording</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const target = menuRecording;
                    setMenuRecordingId(null);
                    void handleCleanRecording(target);
                  }}
                  className="min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-3 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]"
                >
                  <Wand2 className="h-4 w-4 text-[#FF3B1D]" />
                  <span>
                    {menuRecording.cleanedBlob
                      ? 'Re-apply Noise Reduction'
                      : 'Clean Recording (Remove Noise)'}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const target = menuRecording;
                      setMenuRecordingId(null);
                      void handleExportRecording(target, 'mp3', false);
                    }}
                    className="min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3]"
                  >
                    <Download className="h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" />
                    <span>Export MP3</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const target = menuRecording;
                      setMenuRecordingId(null);
                      void handleExportRecording(target, 'wav', false);
                    }}
                    className="min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3]"
                  >
                    <Download className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" />
                    <span>Export WAV</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const target = menuRecording;
                      setMenuRecordingId(null);
                      void handleExportRecording(target, 'aac', false);
                    }}
                    className="min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3]"
                  >
                    <Download className="h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0" />
                    <span>Export AAC</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const target = menuRecording;
                      setMenuRecordingId(null);
                      void handleExportRecording(target, 'm4a', false);
                    }}
                    className="min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3]"
                  >
                    <Download className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>Export M4A</span>
                  </button>
                </div>

                {supportsFolderPicker && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = menuRecording;
                      setMenuRecordingId(null);
                      void handleExportRecording(target, 'mp3', true);
                    }}
                    className="min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-3 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]"
                  >
                    <FolderOpen className="h-4 w-4" />
                    <span>Save to Selected Folder</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    const target = menuRecording;
                    setMenuRecordingId(null);
                    void handleShareRecording(target, 'mp3');
                  }}
                  className="min-h-[44px] px-4 rounded-2xl bg-[#111311] dark:bg-accent-400 text-white dark:text-[#111311] flex items-center gap-3 text-sm font-bold"
                >
                  <Share2 className="h-4 w-4" />
                  <span>Share Audio File</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const id = menuRecording.id;
                    setMenuRecordingId(null);
                    setConfirmDeleteId(id);
                  }}
                  className="min-h-[44px] px-4 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 flex items-center gap-3 text-sm font-bold"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete Recording</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== RENAME MODAL ==================== */}
      <AnimatePresence>
        {renameTargetId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setRenameTargetId(null)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={(e) => void handleSaveRename(e)}
              className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-2xl border border-black/[0.06] dark:border-white/10"
            >
              <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Rename Voice Memo
              </h3>
              <input
                type="text"
                autoFocus
                maxLength={60}
                value={renameDraft}
                onChange={(e) => setRenameDraft(e.target.value)}
                placeholder="Enter recording name"
                className="mt-3 w-full rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-3 text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/10 focus:outline-none focus:border-accent-400"
              />
              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRenameTargetId(null)}
                  className="min-h-[40px] px-4 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#646A63] dark:text-[#9BA399]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] px-4 rounded-xl bg-[#111311] dark:bg-accent-400 text-white dark:text-[#111311] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Save</span>
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== DELETE CONFIRM MODAL ==================== */}
      <AnimatePresence>
        {confirmDeleteId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmDeleteId(null)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-2xl border border-black/[0.06] dark:border-white/10"
            >
              <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Delete Recording?
              </h3>
              <p className="mt-1.5 text-xs text-[#646A63] dark:text-[#9BA399]">
                This will permanently remove this voice recording from your device storage.
              </p>
              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(null)}
                  className="min-h-[40px] px-4 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#646A63] dark:text-[#9BA399]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => void handleDeleteRecording(confirmDeleteId)}
                  className="min-h-[40px] px-4 rounded-xl bg-rose-600 text-white text-xs font-bold"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
