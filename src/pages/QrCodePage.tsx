import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, QrCode, ScanLine } from 'lucide-react';
import { QrCodeGeneratorTool } from '../components/calculator/QrCodeGeneratorTool';
import { QrCodeScannerTool } from '../components/calculator/QrCodeScannerTool';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';

type QrWorkspaceMode = 'hub' | 'generator' | 'scanner';

export const QrCodePage: React.FC = () => {
  const [mode, setMode] = useState<QrWorkspaceMode>('hub');

  useRegisterBackHandler(mode !== 'hub', () => setMode('hub'));

  const activeTitle =
    mode === 'generator' ? 'QR Code Generator' : mode === 'scanner' ? 'QR Code Scanner' : 'QR Code';

  return (
    <div className="space-y-5">
      {/* Top Switcher Bar when inside Generator or Scanner */}
      {mode !== 'hub' && (
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => setMode('hub')}
            className="min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:border-accent-400 transition cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>QR Code</span>
          </button>

          <div className="inline-flex p-1 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] shadow-sm">
            <button
              type="button"
              onClick={() => setMode('generator')}
              className={`min-h-[34px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                mode === 'generator'
                  ? 'bg-accent-300 text-[#111311]'
                  : 'text-[#646A63] dark:text-[#9BA399]'
              }`}
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>Generator</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('scanner')}
              className={`min-h-[34px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                mode === 'scanner'
                  ? 'bg-accent-300 text-[#111311]'
                  : 'text-[#646A63] dark:text-[#9BA399]'
              }`}
            >
              <ScanLine className="h-3.5 w-3.5" />
              <span>Scanner</span>
            </button>
          </div>
        </div>
      )}

      {/* Hub Screen with 2 Options: QR Code Generator & QR Code Scanner */}
      {mode === 'hub' && (
        <>
          <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
            <p className="text-xs font-bold text-accent-600 dark:text-accent-300">
              Offline QR Utilities
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
              {activeTitle}
            </h1>
            <p className="mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-xl">
              Generate downloadable QR code images from text or URLs, or scan QR codes using your
              device camera.
            </p>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setMode('generator')}
              className="group rounded-3xl bg-white dark:bg-[#151815] p-6 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400/70 transition flex flex-col justify-between min-h-[180px] cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="h-12 w-12 rounded-2xl bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300 flex items-center justify-center">
                  <QrCode className="h-6 w-6" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#9BA399] group-hover:text-[#111311] dark:group-hover:text-accent-300 transition" />
              </div>

              <div className="mt-5">
                <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  QR Code Generator
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
                  Convert text, links, emails, or phone numbers into downloadable PNG & SVG QR codes.
                </p>
              </div>
            </motion.button>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.04, duration: 0.2 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setMode('scanner')}
              className="group rounded-3xl bg-white dark:bg-[#151815] p-6 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400/70 transition flex flex-col justify-between min-h-[180px] cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="h-12 w-12 rounded-2xl bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300 flex items-center justify-center">
                  <ScanLine className="h-6 w-6" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#9BA399] group-hover:text-[#111311] dark:group-hover:text-accent-300 transition" />
              </div>

              <div className="mt-5">
                <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  QR Code Scanner
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
                  Scan QR codes live with your device camera or upload a QR image to extract text & URLs.
                </p>
              </div>
            </motion.button>
          </section>
        </>
      )}

      {mode === 'generator' && <QrCodeGeneratorTool />}
      {mode === 'scanner' && <QrCodeScannerTool />}
    </div>
  );
};
