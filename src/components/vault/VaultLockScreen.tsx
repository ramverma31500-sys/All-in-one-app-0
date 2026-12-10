import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  Delete,
  Fingerprint,
  KeyRound,
  Lock,
  ShieldAlert,
  X,
} from 'lucide-react';
import { VaultConfigRecord } from '../../types/vault';
import { VAULT_THEME_STYLES } from './vaultTheme';

interface VaultLockScreenProps {
  config: VaultConfigRecord;
  biometricSupported: boolean;
  onExitVault: () => void;
  onUnlockWithPin: (pin: string) => Promise<{ ok: boolean; error?: string }>;
  onUnlockWithBiometric: () => Promise<{ ok: boolean; error?: string }>;
  onRecoverWithKey: (
    recoveryKey: string,
    newPin: string,
    newPinLength: 4 | 6
  ) => Promise<{ ok: boolean; error?: string }>;
}

export const VaultLockScreen: React.FC<VaultLockScreenProps> = ({
  config,
  biometricSupported,
  onExitVault,
  onUnlockWithPin,
  onUnlockWithBiometric,
  onRecoverWithKey,
}) => {
  const theme = VAULT_THEME_STYLES[config.vaultTheme || 'obsidian-violet'];
  const hasMixedLengths =
    config.decoyEnabled && config.decoyPinLength && config.decoyPinLength !== config.pinLength;
  const maxDigits = hasMixedLengths ? 6 : config.pinLength;

  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(0);
  const [lockoutSec, setLockoutSec] = useState(0);

  // Recovery Modal
  const [recoveryOpen, setRecoveryOpen] = useState(false);
  const [recoveryInput, setRecoveryInput] = useState('');
  const [recoveryNewPin, setRecoveryNewPin] = useState('');
  const [recoveryPinLength, setRecoveryPinLength] = useState<4 | 6>(config.pinLength);
  const [recoveryError, setRecoveryError] = useState('');
  const [recovering, setRecovering] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const diff = config.lockoutUntil - Date.now();
      setLockoutSec(diff > 0 ? Math.ceil(diff / 1000) : 0);
    };
    updateCountdown();
    if (config.lockoutUntil <= Date.now()) return;
    const timer = window.setInterval(updateCountdown, 500);
    return () => window.clearInterval(timer);
  }, [config.lockoutUntil]);

  const submitPin = async (pinToTest: string) => {
    if (verifying || lockoutSec > 0 || pinToTest.length < 4) return;
    setVerifying(true);
    setError('');
    try {
      const res = await onUnlockWithPin(pinToTest);
      if (!res.ok) {
        setError(res.error || 'Incorrect PIN');
        setPin('');
        setShakeTrigger((s) => s + 1);
      }
    } finally {
      setVerifying(false);
    }
  };

  const handleDigit = (digit: string) => {
    if (verifying || lockoutSec > 0 || recoveryOpen) return;
    setError('');
    if (pin.length >= maxDigits) return;
    const next = pin + digit;
    setPin(next);
    if (!hasMixedLengths && next.length === config.pinLength) {
      window.setTimeout(() => submitPin(next), 90);
    }
  };

  const handleBackspace = () => {
    if (verifying || recoveryOpen) return;
    setError('');
    setPin((p) => p.slice(0, -1));
  };

  useEffect(() => {
    if (recoveryOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Enter' && hasMixedLengths && pin.length >= 4) {
        e.preventDefault();
        submitPin(pin);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleBiometric = async () => {
    if (verifying || lockoutSec > 0) return;
    setVerifying(true);
    setError('');
    try {
      const res = await onUnlockWithBiometric();
      if (!res.ok) {
        setError(res.error || 'Biometric unlock failed.');
        setShakeTrigger((s) => s + 1);
      }
    } finally {
      setVerifying(false);
    }
  };

  const handleRecoverySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRecoveryError('');
    if (!recoveryInput.trim()) {
      setRecoveryError('Enter your 24-character Recovery Key.');
      return;
    }
    if (!new RegExp(`^\\d{${recoveryPinLength}}$`).test(recoveryNewPin)) {
      setRecoveryError(`Enter a valid ${recoveryPinLength}-digit new PIN.`);
      return;
    }
    setRecovering(true);
    try {
      const res = await onRecoverWithKey(recoveryInput, recoveryNewPin, recoveryPinLength);
      if (!res.ok) {
        setRecoveryError(res.error || 'Recovery failed.');
      } else {
        setRecoveryOpen(false);
      }
    } finally {
      setRecovering(false);
    }
  };

  return (
    <div
      className={`rounded-3xl ${theme.shellBg} text-white border ${theme.borderSubtle} shadow-2xl p-5 sm:p-7`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={onExitVault}
          className="min-h-[40px] px-3.5 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] text-xs font-bold inline-flex items-center gap-1.5 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>

        {config.failedAttempts > 0 && (
          <span className="text-xs font-bold font-mono-tabular text-amber-300 inline-flex items-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>{config.failedAttempts} failed</span>
          </span>
        )}
      </div>

      <div className="max-w-sm mx-auto text-center space-y-6 py-2">
        <div className="space-y-2">
          <div
            className={`mx-auto h-14 w-14 rounded-2xl ${theme.accentBg} flex items-center justify-center shadow-[0_12px_28px_rgba(124,58,237,0.35)]`}
          >
            <Lock className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">Private Vault Locked</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            {verifying
              ? 'Verifying encryption key...'
              : hasMixedLengths
                ? 'Enter your 4 or 6-digit PIN to decrypt your Vault'
                : `Enter your ${config.pinLength}-digit PIN to decrypt your Vault`}
          </p>
        </div>

        {/* PIN Dots */}
        <motion.div
          key={shakeTrigger}
          animate={shakeTrigger > 0 ? { x: [0, -10, 10, -8, 8, -4, 0] } : undefined}
          transition={{ duration: 0.35 }}
          className="flex items-center justify-center gap-3.5 py-2"
        >
          {Array.from({ length: maxDigits }).map((_, idx) => {
            const filled = idx < pin.length;
            return (
              <motion.div
                key={idx}
                animate={{ scale: filled ? 1.18 : 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className={`h-4 w-4 rounded-full border transition-colors ${
                  filled
                    ? 'bg-gradient-to-br from-[#A78BFA] to-[#60A5FA] border-transparent shadow-[0_0_12px_rgba(167,139,250,0.6)]'
                    : 'bg-transparent border-white/30'
                }`}
              />
            );
          })}
        </motion.div>

        {/* Rate Limit or Error Feedback */}
        <div className="min-h-[24px]">
          {lockoutSec > 0 ? (
            <div className="inline-flex items-center gap-2 text-xs font-bold text-rose-300 font-mono-tabular">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>Rate limit active · Retry in {lockoutSec}s</span>
            </div>
          ) : (
            error && (
              <p className="text-xs font-semibold text-rose-400 inline-flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{error}</span>
              </p>
            )
          )}
        </div>

        {/* Numeric Keypad */}
        <div className="grid grid-cols-3 gap-3 max-w-[270px] mx-auto">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <motion.button
              key={digit}
              type="button"
              whileTap={{ scale: 0.92 }}
              disabled={verifying || lockoutSec > 0}
              onClick={() => handleDigit(digit)}
              className="h-14 rounded-2xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.06] text-xl font-bold font-mono-tabular transition disabled:opacity-40"
            >
              {digit}
            </motion.button>
          ))}

          {config.biometricEnabled && biometricSupported ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              disabled={verifying || lockoutSec > 0}
              onClick={handleBiometric}
              aria-label="Unlock with fingerprint or biometrics"
              className="h-14 rounded-2xl bg-[#7C3AED]/20 hover:bg-[#7C3AED]/30 border border-[#7C3AED]/40 flex items-center justify-center text-[#C4B5FD] transition disabled:opacity-40"
            >
              <Fingerprint className="h-6 w-6" />
            </motion.button>
          ) : (
            <div />
          )}

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            disabled={verifying || lockoutSec > 0}
            onClick={() => handleDigit('0')}
            className="h-14 rounded-2xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.06] text-xl font-bold font-mono-tabular transition disabled:opacity-40"
          >
            0
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            disabled={verifying}
            onClick={handleBackspace}
            aria-label="Delete digit"
            className="h-14 rounded-2xl bg-white/[0.04] hover:bg-white/[0.1] flex items-center justify-center text-slate-300 transition disabled:opacity-40"
          >
            <Delete className="h-5 w-5" />
          </motion.button>
        </div>

        {hasMixedLengths && (
          <button
            type="button"
            disabled={verifying || lockoutSec > 0 || pin.length < 4}
            onClick={() => submitPin(pin)}
            className={`w-full max-w-[270px] mx-auto min-h-[44px] rounded-2xl ${theme.accentBg} text-white text-sm font-bold transition disabled:opacity-40`}
          >
            Unlock Vault
          </button>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs">
          {config.biometricEnabled && biometricSupported && (
            <button
              type="button"
              onClick={handleBiometric}
              disabled={verifying || lockoutSec > 0}
              className="font-bold text-[#60A5FA] hover:underline inline-flex items-center gap-1.5"
            >
              <Fingerprint className="h-4 w-4" />
              <span>Use Biometrics</span>
            </button>
          )}

          {config.recoveryEnabled && (
            <button
              type="button"
              onClick={() => {
                setRecoveryError('');
                setRecoveryInput('');
                setRecoveryNewPin('');
                setRecoveryOpen(true);
              }}
              className="font-bold text-[#A78BFA] hover:underline inline-flex items-center gap-1.5"
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span>Forgot PIN? Use Recovery Key</span>
            </button>
          )}
        </div>
      </div>

      {/* Recovery Key Modal */}
      <AnimatePresence>
        {recoveryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            onClick={() => setRecoveryOpen(false)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleRecoverySubmit}
              className="w-full max-w-md rounded-3xl bg-[#121122] border border-white/10 p-6 text-white space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold flex items-center gap-2">
                  <KeyRound className="h-5 w-5 text-[#A78BFA]" />
                  <span>Recover Vault Access</span>
                </h2>
                <button
                  type="button"
                  onClick={() => setRecoveryOpen(false)}
                  aria-label="Close recovery modal"
                  className="h-9 w-9 rounded-full bg-white/[0.08] flex items-center justify-center"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Enter your 24-character Recovery Key to unwrap your AES-256-GCM encryption key and set a new PIN.
              </p>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Recovery Key</label>
                <input
                  type="text"
                  value={recoveryInput}
                  onChange={(e) => setRecoveryInput(e.target.value.toUpperCase())}
                  placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX"
                  className="w-full min-h-[46px] rounded-2xl bg-white/[0.06] border border-white/10 px-3.5 text-sm font-mono-tabular text-white placeholder:text-slate-500 focus:border-[#7C3AED] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {([4, 6] as const).map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => {
                      setRecoveryPinLength(len);
                      setRecoveryNewPin('');
                    }}
                    className={`min-h-[40px] rounded-xl text-xs font-bold ${
                      recoveryPinLength === len
                        ? 'bg-[#7C3AED] text-white'
                        : 'bg-white/[0.06] text-slate-300'
                    }`}
                  >
                    New {len}-Digit PIN
                  </button>
                ))}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">
                  New {recoveryPinLength}-Digit PIN
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={recoveryPinLength}
                  value={recoveryNewPin}
                  onChange={(e) =>
                    setRecoveryNewPin(e.target.value.replace(/\D/g, '').slice(0, recoveryPinLength))
                  }
                  placeholder={`Enter ${recoveryPinLength} digits`}
                  className="w-full min-h-[46px] rounded-2xl bg-white/[0.06] border border-white/10 px-3.5 text-sm font-mono-tabular text-white focus:border-[#7C3AED] focus:outline-none"
                />
              </div>

              {recoveryError && (
                <p className="text-xs font-semibold text-rose-400">{recoveryError}</p>
              )}

              <button
                type="submit"
                disabled={recovering}
                className={`w-full min-h-[46px] rounded-2xl ${theme.accentBg} text-white text-sm font-bold disabled:opacity-50`}
              >
                {recovering ? 'Verifying Key...' : 'Unlock & Reset PIN'}
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
