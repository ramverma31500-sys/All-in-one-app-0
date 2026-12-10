import { useCallback, useEffect, useRef, useState } from 'react';

export type FlashlightMode = 'off' | 'hardware' | 'screen';

export function useFlashlight() {
  const [mode, setMode] = useState<FlashlightMode>('off');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [screenBrightness, setScreenBrightness] = useState<number>(100);
  const streamRef = useRef<MediaStream | null>(null);
  const trackRef = useRef<MediaStreamTrack | null>(null);

  const stopHardwareStream = useCallback(() => {
    if (trackRef.current) {
      try {
        trackRef.current.stop();
      } catch {
        // ignore
      }
      trackRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {
          // ignore
        }
      });
      streamRef.current = null;
    }
  }, []);

  const turnOff = useCallback(() => {
    stopHardwareStream();
    setMode('off');
    setStatusMessage('');
  }, [stopHardwareStream]);

  const turnOn = useCallback(async (): Promise<FlashlightMode> => {
    // Attempt real hardware torch first when MediaDevices is available
    if (
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function'
    ) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });
        const videoTrack = stream.getVideoTracks()[0];
        if (videoTrack) {
          const capabilities =
            typeof videoTrack.getCapabilities === 'function'
              ? (videoTrack.getCapabilities() as MediaTrackCapabilities & { torch?: boolean })
              : null;

          if (capabilities && capabilities.torch) {
            await videoTrack.applyConstraints({
              advanced: [{ torch: true } as MediaTrackConstraintSet],
            });
            streamRef.current = stream;
            trackRef.current = videoTrack;
            setMode('hardware');
            setStatusMessage('Device camera torch is active.');
            return 'hardware';
          }
        }
        // Camera acquired, but torch capability is unavailable on this hardware/browser
        stream.getTracks().forEach((t) => t.stop());
      } catch {
        // Permission denied or no rear camera available -> fall back cleanly to screen light
      }
    }

    // Full-screen white-screen fallback (never falsely reports hardware torch ON)
    setMode('screen');
    setStatusMessage('Hardware torch unavailable on this device. Using Screen Light.');
    return 'screen';
  }, []);

  const toggle = useCallback(async () => {
    if (mode !== 'off') {
      turnOff();
      return 'off' as FlashlightMode;
    }
    return turnOn();
  }, [mode, turnOff, turnOn]);

  useEffect(() => {
    return () => {
      stopHardwareStream();
    };
  }, [stopHardwareStream]);

  return {
    mode,
    isOn: mode !== 'off',
    isHardwareTorch: mode === 'hardware',
    isScreenLight: mode === 'screen',
    statusMessage,
    screenBrightness,
    setScreenBrightness,
    turnOn,
    turnOff,
    toggle,
  };
}
