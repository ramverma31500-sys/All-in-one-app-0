import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, Share2 } from 'lucide-react';

interface ShareAppPageProps {
  onBack: () => void;
}

export const ShareAppPage: React.FC<ShareAppPageProps> = ({ onBack }) => {
  const [copied, setCopied] = useState(false);
  const [shareNote, setShareNote] = useState('');

  const shareSummary =
    'ALL IN ONE APP — Everything You Need, In One Place: offline My Music, Notes, Fancy Text, Flashlight, Live Clock, QR Code, Typing Test, I LOVE PDF, Calculators & Private Vault.';
  const supportsWebShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleNativeShare = async () => {
    setShareNote('');
    try {
      await navigator.share({
        title: 'ALL IN ONE APP',
        text: shareSummary,
      });
      setShareNote('Shared successfully.');
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      handleCopyDetails();
    }
  };

  const handleCopyDetails = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareSummary);
      } else {
        const input = document.createElement('textarea');
        input.value = shareSummary;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      setShareNote('App details copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setShareNote('Unable to copy automatically.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Invite friends to try ALL IN ONE APP
        </p>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Profile</span>
        </button>
      </div>

      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] text-center space-y-5">
        <div className="mx-auto h-16 w-16 rounded-3xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center">
          <Share2 className="h-8 w-8" />
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3]">
            Share ALL IN ONE APP
          </h1>
          <p className="mt-2 text-sm text-[#646A63] dark:text-[#9BA399] max-w-md mx-auto">
            Share this offline-ready utility hub with friends and family so they can use all tools anytime without internet.
          </p>
        </div>

        <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-3 text-xs font-semibold text-[#4B514A] dark:text-[#B8BFB6]">
          ALL IN ONE APP · Offline Utility Suite (v1.0.0)
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {supportsWebShare && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="w-full sm:w-auto min-h-[48px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition"
            >
              <Share2 className="h-4 w-4" />
              <span>Share via Device</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyDetails}
            className="w-full sm:w-auto min-h-[48px] px-6 rounded-2xl bg-[#111311] dark:bg-[#222721] text-white font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 transition"
          >
            {copied ? <Check className="h-4 w-4 text-accent-300" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Details Copied' : 'Copy App Info'}</span>
          </button>
        </div>

        {shareNote && (
          <p className="text-xs font-semibold text-accent-600 dark:text-accent-300">
            {shareNote}
          </p>
        )}
      </section>
    </div>
  );
};
