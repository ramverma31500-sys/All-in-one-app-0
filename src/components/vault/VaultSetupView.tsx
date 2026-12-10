import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Delete,
  Download,
  Fingerprint,
  KeyRound,
  Lock,
  ShieldCheck,
} from 'lucide-react';

interface VaultSetupViewProps {
  biometricSupported: boolean;
  onExitVault: () => void;
  onCompleteSetup: (params: {
    pin: string;
    pinLength: 4 | 6;
    enableBiometric: boolean;
    enableRecoveryKey: boolean;
  }) => Promise<{ recoveryKey: string | null; biometricError?: string }>;
  onFinishIntoVault: () => void;
}

type SetupStep = 'welcome' | 'create-pin' | 'confirm-pin' | 'recovery-backup';

export const VaultSetupView: React.FC<VaultSetupViewProps> = ({
  biometricSupported,
  onExitVault,
  onCompleteSetup,
  onFinishIntoVault,
}) => {
  const [step, setStep] = useState<SetupStep>('welcome');
  const [pinLength, setPinLength] = useState<4 | 6>(4);
  const [firstPin, setFirstPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [enableBiometric, setEnableBiometric] = useState(false);
  const [enableRecoveryKey, setEnableRecoveryKey] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [generatedRecoveryKey, setGeneratedRecoveryKey] = useState<string | null>(null);
  const [biometricNotice, setBiometricNotice] = useState<string | undefined>();
  const [copiedRecovery, setCopiedRecovery] = useState(false);

  const activePin = step === 'create-pin' ? firstPin : confirmPin;

  const handleDigit = (digit: string) => {
    if (submitting) return;
    setError('');
    if (step === 'create-pin') {
      if (firstPin.length >= pinLength) return;
      const next = firstPin + digit;
      setFirstPin(next);
      if (next.length === pinLength) {
        window.setTimeout(() => setStep('confirm-pin'), 160);
      }
    } else if (step === 'confirm-pin') {
      if (confirmPin.length >= pinLength) return;
      const next = confirmPin + digit;
      setConfirmPin(next);
    }
  };

  const handleBackspace = () => {
    if (submitting) return;
    setError('');
    if (step === 'create-pin') {
      setFirstPin((p) => p.slice(0, -1));
    } else if (step === 'confirm-pin') {
      setConfirmPin((p) => p.slice(0, -1));
    }
  };

  // Support physical keyboard input for digits
  useEffect(() => {
    if (step !== 'create-pin' && step !== 'confirm-pin') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Auto-submit confirm PIN once full length reached
  useEffect(() => {
    if (step !== 'confirm-pin' || confirmPin.length !== pinLength || submitting) return;

    if (confirmPin !== firstPin) {
      setError('PINs do not match. Try again.');
      setConfirmPin('');
      return;
    }

    let cancelled = false;
    const finalize = async () => {
      setSubmitting(true);
      setError('');
      try {
        const res = await onCompleteSetup({
          pin: firstPin,
          pinLength,
          enableBiometric,
          enableRecoveryKey,
        });
        if (cancelled) return;
        setBiometricNotice(res.biometricError);
        if (res.recoveryKey) {
          setGeneratedRecoveryKey(res.recoveryKey);
          setStep('recovery-backup');
        } else {
          onFinishIntoVault();
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Vault encryption setup failed.');
          setConfirmPin('');
        }
      } finally {
        if (!cancelled) setSubmitting(false);
      }
    };
    finalize();
    return () => {
      cancelled = true;
    };
  }, [
    step,
    confirmPin,
    firstPin,
    pinLength,
    submitting,
    enableBiometric,
    enableRecoveryKey,
    onCompleteSetup,
    onFinishIntoVault,
  ]);

  const handleCopyRecovery = async () => {
    if (!generatedRecoveryKey) return;
    try {
      await navigator.clipboard.writeText(generatedRecoveryKey);
      setCopiedRecovery(true);
      window.setTimeout(() => setCopiedRecovery(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleDownloadRecovery = () => {
    if (!generatedRecoveryKey) return;
    const content = [
      'ALL IN ONE APP — PRIVATE VAULT RECOVERY KEY',
      '===========================================',
      `Recovery Key: ${generatedRecoveryKey}`,
      `Created: ${new Date().toLocaleString()}`,
      '',
      'IMPORTANT:',
      'Keep this recovery key in a safe offline place.',
      'Losing both your Vault PIN and this Recovery Key makes encrypted files permanently inaccessible.',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'private-vault-recovery-key.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 2500);
  };

  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#0A0914] via-[#110E27] to-[#080B18] text-white border border-white/[0.08] shadow-2xl p-5 sm:p-7">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={() => {
            if (step === 'confirm-pin') {
              setConfirmPin('');
              setError('');
              setStep('create-pin');
            } else if (step === 'create-pin') {
              setFirstPin('');
              setError('');
              setStep('welcome');
            } else {
              onExitVault();
            }
          }}
          className="min-h-[40px] px-3.5 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] text-xs font-bold inline-flex items-center gap-1.5 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{step === 'welcome' || step === 'recovery-backup' ? 'Back to Home' : 'Back'}</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs font-bold text-[#A78BFA]">
          <ShieldCheck className="h-4 w-4" />
          <span>AES-256-GCM Setup</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="max-w-xl mx-auto space-y-6"
          >
            <div className="text-center space-y-3">
              <div className="mx-auto h-16 w-16 rounded-3xl bg-gradient-to-br from-[#7C3AED] to-[#2563EB] flex items-center justify-center shadow-[0_12px_32px_rgba(124,58,237,0.38)]">
                <Lock className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">
                Set Up Private Vault
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Encrypt private photos, videos, and documents locally on your device using Web Crypto AES-256-GCM. Nothing is ever uploaded or logged.
              </p>
            </div>

            <div className="rounded-2xl bg-white/[0.05] border border-white/[0.08] p-4 space-y-3">
              <h2 className="text-xs font-bold text-[#A78BFA]">How Your Vault Is Protected</h2>
              <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                <li>
                  • A random 256-bit AES-GCM encryption key is generated locally for your files.
                </li>
                <li>
                  • Your PIN is never stored in plain text — it derives a wrapping key via PBKDF2-SHA-256 (310,000 rounds).
                </li>
                <li>
                  • Thumbnails and media stay encrypted inside isolated IndexedDB app storage and lock automatically in the background.
                </li>
              </ul>
            </div>

            {/* PIN Length Selector */}
            <div className="rounded-2xl bg-white/[0.05] border border-white/[0.08] p-4 space-y-3">
              <span className="text-xs font-bold text-slate-200 block">Choose PIN Length</span>
              <div className="grid grid-cols-2 gap-2.5">
                {([4, 6] as const).map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => {
                      setPinLength(len);
                      setFirstPin('');
                      setConfirmPin('');
                    }}
                    className={`min-h-[44px] rounded-xl text-xs font-bold transition ${
                      pinLength === len
                        ? 'bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] text-white shadow-md'
                        : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.1]'
                    }`}
                  >
                    {len}-Digit PIN
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Biometrics & Recovery Key */}
            <div className="space-y-2.5">
              <button
                type="button"
                disabled={!biometricSupported}
                onClick={() => setEnableBiometric((v) => !v)}
                className="w-full min-h-[54px] rounded-2xl bg-white/[0.05] border border-white/[0.08] px-4 py-3 flex items-center justify-between gap-3 text-left disabled:opacity-50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Fingerprint className="h-5 w-5 text-[#60A5FA] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white">Fingerprint / Biometric Unlock</p>
                    <p className="text-xs text-slate-400">
                      {biometricSupported
                        ? 'Available via device platform authenticator'
                        : 'Unavailable in this browser context — PIN will protect vault'}
                    </p>
                  </div>
                </div>
                <span
                  className={`h-6 w-11 rounded-full p-0.5 transition shrink-0 ${
                    enableBiometric && biometricSupported ? 'bg-[#7C3AED]' : 'bg-white/15'
                  }`}
                >
                  <span
                    className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                      enableBiometric && biometricSupported ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>

              <button
                type="button"
                onClick={() => setEnableRecoveryKey((v) => !v)}
                className="w-full min-h-[54px] rounded-2xl bg-white/[0.05] border border-white/[0.08] px-4 py-3 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <KeyRound className="h-5 w-5 text-[#A78BFA] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white">Generate Recovery Key</p>
                    <p className="text-xs text-slate-400">
                      Recommended backup in case you forget your PIN
                    </p>
                  </div>
                </div>
                <span
                  className={`h-6 w-11 rounded-full p-0.5 transition shrink-0 ${
                    enableRecoveryKey ? 'bg-[#7C3AED]' : 'bg-white/15'
                  }`}
                >
                  <span
                    className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                      enableRecoveryKey ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>
            </div>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-400/25 p-3.5 flex items-start gap-2.5 text-xs text-amber-200 leading-relaxed">
              <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
              <span>
                Zero-backdoor policy: Losing both your PIN and your Recovery Key will make encrypted Vault files permanently inaccessible.
              </span>
            </div>

            <button
              type="button"
              onClick={() => setStep('create-pin')}
              className="w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white font-bold text-sm shadow-[0_10px_28px_rgba(124,58,237,0.35)] hover:opacity-95 active:scale-[0.98] transition"
            >
              Create {pinLength}-Digit Vault PIN
            </button>
          </motion.div>
        )}

        {(step === 'create-pin' || step === 'confirm-pin') && (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.2 }}
            className="max-w-sm mx-auto text-center space-y-6 py-2"
          >
            <div>
              <div className="mx-auto h-12 w-12 rounded-2xl bg-white/[0.08] flex items-center justify-center mb-3">
                <Lock className="h-6 w-6 text-[#A78BFA]" />
              </div>
              <h2 className="text-xl font-extrabold">
                {step === 'create-pin' ? `Create ${pinLength}-Digit PIN` : 'Confirm Your PIN'}
              </h2>
              <p className="mt-1 text-xs text-slate-300">
                {step === 'create-pin'
                  ? 'Choose a numeric PIN you can remember.'
                  : submitting
                    ? 'Generating AES-256-GCM encryption keys...'
                    : 'Re-enter your PIN to verify and encrypt your Vault.'}
              </p>
            </div>

            {/* PIN Dots */}
            <div className="flex items-center justify-center gap-3.5 py-2">
              {Array.from({ length: pinLength }).map((_, idx) => {
                const filled = idx < activePin.length;
                return (
                  <motion.div
                    key={idx}
                    animate={{ scale: filled ? 1.15 : 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className={`h-4 w-4 rounded-full border transition-colors ${
                      filled
                        ? 'bg-gradient-to-br from-[#A78BFA] to-[#60A5FA] border-transparent shadow-[0_0_12px_rgba(167,139,250,0.6)]'
                        : 'bg-transparent border-white/30'
                    }`}
                  />
                );
              })}
            </div>

            {error && (
              <p className="text-xs font-semibold text-rose-400 min-h-[18px]">{error}</p>
            )}

            {/* Keypad */}
            <div className="grid grid-cols-3 gap-3 max-w-[270px] mx-auto">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <motion.button
                  key={digit}
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  disabled={submitting}
                  onClick={() => handleDigit(digit)}
                  className="h-14 rounded-2xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.06] text-xl font-bold font-mono-tabular transition disabled:opacity-50"
                >
                  {digit}
                </motion.button>
              ))}
              <div />
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                disabled={submitting}
                onClick={() => handleDigit('0')}
                className="h-14 rounded-2xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.06] text-xl font-bold font-mono-tabular transition disabled:opacity-50"
              >
                0
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                disabled={submitting}
                onClick={handleBackspace}
                aria-label="Backspace digit"
                className="h-14 rounded-2xl bg-white/[0.04] hover:bg-white/[0.1] flex items-center justify-center text-slate-300 transition disabled:opacity-50"
              >
                <Delete className="h-5 w-5" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 'recovery-backup' && generatedRecoveryKey && (
          <motion.div
            key="recovery-backup"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="max-w-lg mx-auto space-y-5"
          >
            <div className="text-center space-y-2">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold">Save Your Recovery Key</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Write down or save this key offline. It is the only backup way to unwrap your encryption key if you forget your PIN.
              </p>
            </div>

            {biometricNotice && (
              <div className="rounded-2xl bg-amber-500/15 border border-amber-400/25 p-3 text-xs text-amber-200">
                {biometricNotice}
              </div>
            )}

            <div className="rounded-2xl bg-[#070710] border border-[#7C3AED]/40 p-4 text-center">
              <p className="text-[11px] font-bold text-[#A78BFA] mb-1.5">
                24-Character Vault Recovery Key
              </p>
              <p className="font-mono-tabular text-sm sm:text-base font-extrabold tracking-wider text-white break-all select-all">
                {generatedRecoveryKey}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCopyRecovery}
                className="min-h-[44px] rounded-2xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-bold inline-flex items-center justify-center gap-2 transition"
              >
                {copiedRecovery ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                <span>{copiedRecovery ? 'Copied Key' : 'Copy Key'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadRecovery}
                className="min-h-[44px] rounded-2xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-bold inline-flex items-center justify-center gap-2 transition"
              >
                <Download className="h-4 w-4" />
                <span>Save .TXT Backup</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onFinishIntoVault}
              className="w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white font-bold text-sm shadow-lg hover:opacity-95 active:scale-[0.98] transition"
            >
              I Saved My Key — Open Private Vault
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
