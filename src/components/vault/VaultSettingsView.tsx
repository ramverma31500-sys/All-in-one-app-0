import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  EyeOff,
  Fingerprint,
  HardDrive,
  Info,
  KeyRound,
  Lock,
  Palette,
  ShieldAlert,
  ShieldCheck,
  Timer,
  Trash2,
} from 'lucide-react';
import { ConfirmDialog } from '../common/ConfirmDialog';
import {
  AutoLockOption,
  IntruderAttemptRecord,
  VaultConfigRecord,
  VaultScope,
  VaultStorageSummary,
  VaultTheme,
} from '../../types/vault';
import { formatBytes, formatRelativeTime } from '../../utils/formatters';
import { VAULT_THEME_STYLES } from './vaultTheme';

interface VaultSettingsViewProps {
  config: VaultConfigRecord;
  unlockedScope: VaultScope;
  biometricSupported: boolean;
  storageSummary: VaultStorageSummary;
  intruderLogs: IntruderAttemptRecord[];
  onChangePin: (
    currentPin: string,
    newPin: string,
    newLength: 4 | 6
  ) => Promise<{ ok: boolean; error?: string }>;
  onToggleBiometric: (enable: boolean) => Promise<{ ok: boolean; error?: string }>;
  onUpdateAutoLock: (option: AutoLockOption, lockOnBackground: boolean) => Promise<void>;
  onUpdateVaultTheme: (theme: VaultTheme) => Promise<void>;
  onRegenerateRecoveryKey: (
    currentPin: string
  ) => Promise<{ ok: boolean; recoveryKey?: string; error?: string }>;
  onDisableRecoveryKey: (currentPin: string) => Promise<{ ok: boolean; error?: string }>;
  onConfigureDecoyMode: (
    decoyPin: string,
    realPinVerify: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onDisableDecoyMode: () => Promise<void>;
  onClearIntruderLogs: () => Promise<void>;
  onClearCurrentVault: () => Promise<void>;
  onResetEntireVault: () => Promise<void>;
}

export const VaultSettingsView: React.FC<VaultSettingsViewProps> = ({
  config,
  unlockedScope,
  biometricSupported,
  storageSummary,
  intruderLogs,
  onChangePin,
  onToggleBiometric,
  onUpdateAutoLock,
  onUpdateVaultTheme,
  onRegenerateRecoveryKey,
  onDisableRecoveryKey,
  onConfigureDecoyMode,
  onDisableDecoyMode,
  onClearIntruderLogs,
  onClearCurrentVault,
  onResetEntireVault,
}) => {
  const theme = VAULT_THEME_STYLES[config.vaultTheme || 'obsidian-violet'];
  const isReal = unlockedScope === 'real';

  // Change PIN form state
  const [currentPin, setCurrentPin] = useState('');
  const [newPinLength, setNewPinLength] = useState<4 | 6>(config.pinLength);
  const [newPin, setNewPin] = useState('');
  const [confirmNewPin, setConfirmNewPin] = useState('');
  const [pinMsg, setPinMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Biometric feedback
  const [bioStatusMsg, setBioStatusMsg] = useState('');

  // Recovery key state
  const [recPinVerify, setRecPinVerify] = useState('');
  const [revealedRecoveryKey, setRevealedRecoveryKey] = useState<string | null>(null);
  const [recCopied, setRecCopied] = useState(false);
  const [recMsg, setRecMsg] = useState('');

  // Decoy PIN state
  const [decoyPinLength, setDecoyPinLength] = useState<4 | 6>(4);
  const [decoyPin, setDecoyPin] = useState('');
  const [decoyRealPin, setDecoyRealPin] = useState('');
  const [decoyMsg, setDecoyMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Clear confirmations
  const [confirmClearScope, setConfirmClearScope] = useState(false);
  const [confirmResetVault, setConfirmResetVault] = useState(false);
  const recCopyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (recCopyTimerRef.current !== null) {
        window.clearTimeout(recCopyTimerRef.current);
      }
    };
  }, []);

  const handleSubmitChangePin = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinMsg(null);
    if (!new RegExp(`^\\d{${newPinLength}}$`).test(newPin)) {
      setPinMsg({ type: 'err', text: `New PIN must be ${newPinLength} numeric digits.` });
      return;
    }
    if (newPin !== confirmNewPin) {
      setPinMsg({ type: 'err', text: 'New PIN and confirmation do not match.' });
      return;
    }
    const res = await onChangePin(currentPin, newPin, newPinLength);
    if (!res.ok) {
      setPinMsg({ type: 'err', text: res.error || 'Could not update PIN.' });
    } else {
      setCurrentPin('');
      setNewPin('');
      setConfirmNewPin('');
      setPinMsg({ type: 'ok', text: 'Vault PIN updated cleanly.' });
    }
  };

  const handleToggleBio = async () => {
    setBioStatusMsg('');
    const res = await onToggleBiometric(!config.biometricEnabled);
    if (!res.ok) {
      setBioStatusMsg(res.error || 'Could not change biometric setting.');
    } else {
      setBioStatusMsg(
        !config.biometricEnabled
          ? 'Platform biometric unlock enabled.'
          : 'Biometric unlock disabled.'
      );
    }
  };

  const handleGenerateRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    setRecMsg('');
    const res = await onRegenerateRecoveryKey(recPinVerify);
    if (!res.ok || !res.recoveryKey) {
      setRecMsg(res.error || 'Failed to generate recovery key.');
      return;
    }
    setRevealedRecoveryKey(res.recoveryKey);
    setRecPinVerify('');
    setRecMsg('New Recovery Key active. Save it safely offline.');
  };

  const handleSaveDecoy = async (e: React.FormEvent) => {
    e.preventDefault();
    setDecoyMsg(null);
    if (!new RegExp(`^\\d{${decoyPinLength}}$`).test(decoyPin)) {
      setDecoyMsg({ type: 'err', text: `Decoy PIN must be ${decoyPinLength} digits.` });
      return;
    }
    const res = await onConfigureDecoyMode(decoyPin, decoyRealPin);
    if (!res.ok) {
      setDecoyMsg({ type: 'err', text: res.error || 'Could not configure Fake Vault.' });
    } else {
      setDecoyPin('');
      setDecoyRealPin('');
      setDecoyMsg({
        type: 'ok',
        text: 'Fake Vault enabled. Entering your Decoy PIN opens an isolated decoy vault.',
      });
    }
  };

  return (
    <div className="space-y-5">
      {/* Decoy Notice: in Decoy mode, never expose real security settings */}
      {!isReal && (
        <section className="rounded-3xl bg-[#121122] border border-white/10 p-5 text-xs text-slate-300 leading-relaxed">
          Vault preferences are limited in this session. Sign in with your primary PIN to manage primary encryption keys, Fake Vault PINs, and recovery keys.
        </section>
      )}

      {/* 1. Vault Theme Settings */}
      <section className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-5 space-y-3`}>
        <div className="flex items-center gap-2 text-sm font-extrabold text-white">
          <Palette className="h-4 w-4 text-[#A78BFA]" />
          <span>Vault Theme</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {(
            [
              { id: 'obsidian-violet', label: 'Obsidian Violet' },
              { id: 'midnight-blue', label: 'Midnight Blue' },
              { id: 'amoled-black', label: 'AMOLED Black' },
            ] as const
          ).map((t) => {
            const active = (config.vaultTheme || 'obsidian-violet') === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onUpdateVaultTheme(t.id)}
                className={`min-h-[44px] px-4 rounded-2xl text-xs font-bold transition ${
                  active
                    ? `${theme.accentBg} text-white shadow-md`
                    : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.1]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Auto-Lock Settings */}
      <section className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-5 space-y-4`}>
        <div className="flex items-center gap-2 text-sm font-extrabold text-white">
          <Timer className="h-4 w-4 text-[#60A5FA]" />
          <span>Auto-Lock &amp; Background Protection</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {(
            [
              { id: 'immediate', label: 'Immediate' },
              { id: '30', label: '30 sec' },
              { id: '60', label: '1 min' },
              { id: '300', label: '5 min' },
              { id: '900', label: '15 min' },
              { id: 'never', label: 'Manual' },
            ] as { id: AutoLockOption; label: string }[]
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onUpdateAutoLock(opt.id, config.lockOnBackground)}
              className={`min-h-[40px] rounded-xl text-xs font-bold transition ${
                config.autoLockOption === opt.id
                  ? `${theme.accentBg} text-white`
                  : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.1]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onUpdateAutoLock(config.autoLockOption, !config.lockOnBackground)}
          className="w-full min-h-[48px] rounded-2xl bg-white/[0.05] px-4 py-2.5 flex items-center justify-between gap-3 text-left"
        >
          <div>
            <p className="text-xs sm:text-sm font-bold text-white">Lock When App Goes to Background</p>
            <p className="text-[11px] text-slate-400">
              Clears decrypted keys and thumbnails whenever you switch apps or tabs
            </p>
          </div>
          <span
            className={`h-6 w-11 rounded-full p-0.5 transition shrink-0 ${
              config.lockOnBackground ? 'bg-[#7C3AED]' : 'bg-white/15'
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                config.lockOnBackground ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </span>
        </button>
      </section>

      {isReal && (
        <>
          {/* 3. Biometric / Fingerprint Lock */}
          <section className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-5 space-y-3`}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 rounded-2xl bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                  <Fingerprint className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold text-white">Fingerprint / Biometrics</h3>
                  <p className="text-xs text-slate-400">
                    {biometricSupported
                      ? config.biometricEnabled
                        ? 'Enabled via platform authenticator'
                        : 'Supported on this device — tap to enable'
                      : 'Unavailable in this browser environment'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={!biometricSupported && !config.biometricEnabled}
                onClick={handleToggleBio}
                className={`min-h-[40px] px-4 rounded-xl text-xs font-bold transition disabled:opacity-40 ${
                  config.biometricEnabled
                    ? 'bg-rose-500/20 text-rose-300'
                    : `${theme.accentBg} text-white`
                }`}
              >
                {config.biometricEnabled ? 'Disable' : 'Enable'}
              </button>
            </div>
            {bioStatusMsg && <p className="text-xs text-[#A78BFA]">{bioStatusMsg}</p>}
          </section>

          {/* 4. Change PIN */}
          <form
            onSubmit={handleSubmitChangePin}
            className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-5 space-y-3.5`}
          >
            <div className="flex items-center gap-2 text-sm font-extrabold text-white">
              <Lock className="h-4 w-4 text-[#A78BFA]" />
              <span>Change Vault PIN</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {([4, 6] as const).map((len) => (
                <button
                  key={len}
                  type="button"
                  onClick={() => {
                    setNewPinLength(len);
                    setNewPin('');
                    setConfirmNewPin('');
                  }}
                  className={`min-h-[38px] rounded-xl text-xs font-bold ${
                    newPinLength === len ? 'bg-[#7C3AED] text-white' : 'bg-white/[0.06] text-slate-300'
                  }`}
                >
                  New {len}-Digit PIN
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="password"
                inputMode="numeric"
                value={currentPin}
                onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Current PIN"
                className="min-h-[44px] rounded-2xl bg-white/[0.06] border border-white/10 px-3.5 text-sm font-mono-tabular text-white focus:border-[#7C3AED] focus:outline-none"
              />
              <input
                type="password"
                inputMode="numeric"
                value={newPin}
                onChange={(e) =>
                  setNewPin(e.target.value.replace(/\D/g, '').slice(0, newPinLength))
                }
                placeholder={`New ${newPinLength}-digit PIN`}
                className="min-h-[44px] rounded-2xl bg-white/[0.06] border border-white/10 px-3.5 text-sm font-mono-tabular text-white focus:border-[#7C3AED] focus:outline-none"
              />
              <input
                type="password"
                inputMode="numeric"
                value={confirmNewPin}
                onChange={(e) =>
                  setConfirmNewPin(e.target.value.replace(/\D/g, '').slice(0, newPinLength))
                }
                placeholder="Confirm new PIN"
                className="min-h-[44px] rounded-2xl bg-white/[0.06] border border-white/10 px-3.5 text-sm font-mono-tabular text-white focus:border-[#7C3AED] focus:outline-none"
              />
            </div>

            {pinMsg && (
              <p
                className={`text-xs font-semibold ${
                  pinMsg.type === 'ok' ? 'text-emerald-300' : 'text-rose-400'
                }`}
              >
                {pinMsg.text}
              </p>
            )}

            <button
              type="submit"
              className={`min-h-[42px] px-5 rounded-2xl ${theme.accentBg} text-white text-xs font-bold`}
            >
              Update Vault PIN
            </button>
          </form>

          {/* 5. Recovery Key Management */}
          <section className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-5 space-y-3.5`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-white">
                <KeyRound className="h-4 w-4 text-[#A78BFA]" />
                <span>Recovery Key Management</span>
              </div>
              <span
                className={`text-xs font-bold ${
                  config.recoveryEnabled ? 'text-emerald-300' : 'text-amber-300'
                }`}
              >
                {config.recoveryEnabled ? 'Active' : 'Disabled'}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Losing both your PIN and Recovery Key makes encrypted files permanently inaccessible. There is no hidden master PIN or backdoor.
            </p>

            <form onSubmit={handleGenerateRecovery} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="password"
                inputMode="numeric"
                value={recPinVerify}
                onChange={(e) => setRecPinVerify(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter current PIN to rotate/generate key"
                className="flex-1 min-h-[44px] rounded-2xl bg-white/[0.06] border border-white/10 px-3.5 text-sm font-mono-tabular text-white focus:border-[#7C3AED] focus:outline-none"
              />
              <button
                type="submit"
                className={`min-h-[44px] px-4 rounded-2xl ${theme.accentBg} text-white text-xs font-bold whitespace-nowrap`}
              >
                {config.recoveryEnabled ? 'Rotate Recovery Key' : 'Enable Recovery Key'}
              </button>
              {config.recoveryEnabled && (
                <button
                  type="button"
                  onClick={async () => {
                    const res = await onDisableRecoveryKey(recPinVerify);
                    setRecMsg(
                      res.ok
                        ? 'Recovery key removed.'
                        : res.error || 'Enter current PIN first to disable.'
                    );
                    if (res.ok) {
                      setRevealedRecoveryKey(null);
                      setRecPinVerify('');
                    }
                  }}
                  className="min-h-[44px] px-4 rounded-2xl bg-rose-500/15 text-rose-300 text-xs font-bold whitespace-nowrap"
                >
                  Disable
                </button>
              )}
            </form>

            {recMsg && <p className="text-xs text-[#A78BFA]">{recMsg}</p>}

            {revealedRecoveryKey && (
              <div className="rounded-2xl bg-[#080811] border border-[#7C3AED]/40 p-4 space-y-3">
                <p className="font-mono-tabular text-xs sm:text-sm font-extrabold text-white break-all">
                  {revealedRecoveryKey}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      await navigator.clipboard.writeText(revealedRecoveryKey).catch(() => {});
                      setRecCopied(true);
                      if (recCopyTimerRef.current !== null) {
                        window.clearTimeout(recCopyTimerRef.current);
                      }
                      recCopyTimerRef.current = window.setTimeout(() => {
                        recCopyTimerRef.current = null;
                        setRecCopied(false);
                      }, 1800);
                    }}
                    className="min-h-[38px] px-3.5 rounded-xl bg-white/[0.08] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    {recCopied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{recCopied ? 'Copied' : 'Copy Key'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const blob = new Blob([revealedRecoveryKey], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'private-vault-recovery-key.txt';
                      document.body.appendChild(a);
                      a.click();
                      document.body.removeChild(a);
                      window.setTimeout(() => URL.revokeObjectURL(url), 2000);
                    }}
                    className="min-h-[38px] px-3.5 rounded-xl bg-white/[0.08] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Save .TXT</span>
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* 6. Fake Vault / Decoy Mode */}
          <section className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-5 space-y-3.5`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-white">
                <EyeOff className="h-4 w-4 text-[#60A5FA]" />
                <span>Fake Vault (Decoy Mode)</span>
              </div>
              <span
                className={`text-xs font-bold ${
                  config.decoyEnabled ? 'text-emerald-300' : 'text-slate-400'
                }`}
              >
                {config.decoyEnabled ? `Enabled (${config.decoyPinLength}-digit)` : 'Off'}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Set a separate Decoy PIN that unlocks an isolated empty/decoy vault with its own AES-256-GCM key, keeping your real files hidden.
            </p>

            <form onSubmit={handleSaveDecoy} className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                {([4, 6] as const).map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => {
                      setDecoyPinLength(len);
                      setDecoyPin('');
                    }}
                    className={`min-h-[38px] rounded-xl text-xs font-bold ${
                      decoyPinLength === len ? 'bg-[#2563EB] text-white' : 'bg-white/[0.06] text-slate-300'
                    }`}
                  >
                    Decoy {len}-Digit PIN
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="password"
                  inputMode="numeric"
                  value={decoyRealPin}
                  onChange={(e) => setDecoyRealPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Verify primary PIN"
                  className="min-h-[44px] rounded-2xl bg-white/[0.06] border border-white/10 px-3.5 text-sm font-mono-tabular text-white focus:border-[#3B82F6] focus:outline-none"
                />
                <input
                  type="password"
                  inputMode="numeric"
                  value={decoyPin}
                  onChange={(e) =>
                    setDecoyPin(e.target.value.replace(/\D/g, '').slice(0, decoyPinLength))
                  }
                  placeholder={`New ${decoyPinLength}-digit Decoy PIN`}
                  className="min-h-[44px] rounded-2xl bg-white/[0.06] border border-white/10 px-3.5 text-sm font-mono-tabular text-white focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
              {decoyMsg && (
                <p
                  className={`text-xs font-semibold ${
                    decoyMsg.type === 'ok' ? 'text-emerald-300' : 'text-rose-400'
                  }`}
                >
                  {decoyMsg.text}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  className={`min-h-[42px] px-4 rounded-2xl ${theme.accentBg} text-white text-xs font-bold`}
                >
                  {config.decoyEnabled ? 'Update Decoy PIN' : 'Enable Fake Vault'}
                </button>
                {config.decoyEnabled && (
                  <button
                    type="button"
                    onClick={onDisableDecoyMode}
                    className="min-h-[42px] px-4 rounded-2xl bg-rose-500/15 text-rose-300 text-xs font-bold"
                  >
                    Disable Fake Vault
                  </button>
                )}
              </div>
            </form>
          </section>

          {/* 7. Intruder Attempt Log */}
          <section className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-5 space-y-3`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-white">
                <ShieldAlert className="h-4 w-4 text-amber-300" />
                <span>Intruder Attempt Log</span>
              </div>
              {intruderLogs.length > 0 && (
                <button
                  type="button"
                  onClick={onClearIntruderLogs}
                  className="text-xs font-bold text-slate-400 hover:text-white"
                >
                  Clear Log
                </button>
              )}
            </div>

            {intruderLogs.length === 0 ? (
              <p className="text-xs text-slate-400">No failed unlock attempts recorded.</p>
            ) : (
              <div className="max-h-48 overflow-auto divide-y divide-white/[0.06]">
                {intruderLogs.map((log) => (
                  <div key={log.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-amber-300">{log.note}</p>
                      <p className="text-[11px] text-slate-400">
                        {new Date(log.timestamp).toLocaleString()} · {log.pinLengthEntered} digits entered
                      </p>
                    </div>
                    <span className="text-[11px] font-mono-tabular text-slate-400 shrink-0">
                      {formatRelativeTime(log.timestamp)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {/* 8. Storage Information */}
      <section className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-5 space-y-3`}>
        <div className="flex items-center gap-2 text-sm font-extrabold text-white">
          <HardDrive className="h-4 w-4 text-[#60A5FA]" />
          <span>Vault Storage Breakdown</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="rounded-2xl bg-white/[0.05] p-3">
            <p className="text-slate-400">Photos ({storageSummary.photosCount})</p>
            <p className="mt-1 font-bold font-mono-tabular text-white">
              {formatBytes(storageSummary.photosBytes)}
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.05] p-3">
            <p className="text-slate-400">Videos ({storageSummary.videosCount})</p>
            <p className="mt-1 font-bold font-mono-tabular text-white">
              {formatBytes(storageSummary.videosBytes)}
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.05] p-3">
            <p className="text-slate-400">Documents ({storageSummary.documentsCount})</p>
            <p className="mt-1 font-bold font-mono-tabular text-white">
              {formatBytes(storageSummary.documentsBytes)}
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.05] p-3">
            <p className="text-slate-400">Other ({storageSummary.otherCount})</p>
            <p className="mt-1 font-bold font-mono-tabular text-white">
              {formatBytes(storageSummary.otherBytes)}
            </p>
          </div>
        </div>
      </section>

      {/* 9. Security & Privacy Information */}
      <section className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-5 space-y-3`}>
        <div className="flex items-center gap-2 text-sm font-extrabold text-white">
          <ShieldCheck className="h-4 w-4 text-emerald-300" />
          <span>Security &amp; Privacy Architecture</span>
        </div>
        <div className="text-xs text-slate-300 leading-relaxed space-y-2">
          <p className="flex items-start gap-2">
            <Info className="h-4 w-4 text-[#A78BFA] shrink-0 mt-0.5" />
            <span>
              <strong>Web Crypto AES-256-GCM:</strong> Every file and media thumbnail is encrypted individually with a random 256-bit key and fresh 96-bit IV, verified via SHA-256 checksums before saving and before restoring.
            </span>
          </p>
          <p>
            <strong>Key Derivation:</strong> Your PIN is never stored in plain text. PBKDF2-HMAC-SHA-256 (310,000 iterations) derives a wrapping key to unlock your encrypted Vault key.
          </p>
          <p>
            <strong>Zero Upload &amp; Browser Sandbox Note:</strong> All operations run 100% offline. In a web/PWA runtime, hardware Android Keystore and automatic deletion of source files from OS Gallery require native Android permissions; web browsers isolate encrypted payloads inside IndexedDB and verify platform biometrics via WebAuthn when supported.
          </p>
        </div>
      </section>

      {/* 10. Clear Vault */}
      <section className="rounded-3xl bg-rose-950/25 border border-rose-500/25 p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-extrabold text-rose-300">
          <AlertTriangle className="h-4 w-4" />
          <span>Clear Vault Data</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => setConfirmClearScope(true)}
            className="flex-1 min-h-[44px] px-4 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs font-bold inline-flex items-center justify-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear Encrypted Files</span>
          </button>

          {isReal && (
            <button
              type="button"
              onClick={() => setConfirmResetVault(true)}
              className="flex-1 min-h-[44px] px-4 rounded-2xl bg-rose-600/30 hover:bg-rose-600/45 text-white text-xs font-bold inline-flex items-center justify-center gap-2"
            >
              <Trash2 className="h-4 w-4" />
              <span>Factory Reset Private Vault</span>
            </button>
          )}
        </div>
      </section>

      <ConfirmDialog
        open={confirmClearScope}
        title="Clear all files in this Vault?"
        description="All encrypted photos, videos, documents, and folders in the currently unlocked vault will be permanently erased."
        confirmLabel="Clear All Files"
        destructive
        onConfirm={async () => {
          await onClearCurrentVault();
          setConfirmClearScope(false);
        }}
        onCancel={() => setConfirmClearScope(false)}
      />

      <ConfirmDialog
        open={confirmResetVault}
        title="Factory reset Private Vault?"
        description="This permanently deletes all encrypted files, PINs, Recovery Key, Decoy Vault, and intruder logs. Your Notes, Music, and other app tools stay untouched."
        confirmLabel="Erase Entire Vault"
        destructive
        onConfirm={async () => {
          await onResetEntireVault();
          setConfirmResetVault(false);
        }}
        onCancel={() => setConfirmResetVault(false)}
      />
    </div>
  );
};
