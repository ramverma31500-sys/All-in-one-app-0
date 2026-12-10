import { VaultTheme } from '../../types/vault';

export interface VaultThemeStyles {
  shellBg: string;
  heroGradient: string;
  cardBg: string;
  cardMutedBg: string;
  accentBg: string;
  accentText: string;
  ringAccent: string;
  borderSubtle: string;
}

export const VAULT_THEME_STYLES: Record<VaultTheme, VaultThemeStyles> = {
  'obsidian-violet': {
    shellBg: 'bg-gradient-to-br from-[#0A0914] via-[#100D24] to-[#080B18]',
    heroGradient: 'bg-gradient-to-br from-[#2B1B54] via-[#1C1E4F] to-[#111229]',
    cardBg: 'bg-[#121122]/90',
    cardMutedBg: 'bg-[#1A1830]',
    accentBg: 'bg-gradient-to-r from-[#7C3AED] to-[#3B82F6]',
    accentText: 'text-[#A78BFA]',
    ringAccent: 'focus:border-[#7C3AED] focus:ring-[#7C3AED]/25',
    borderSubtle: 'border-white/[0.08]',
  },
  'midnight-blue': {
    shellBg: 'bg-gradient-to-br from-[#060B18] via-[#0B142C] to-[#080915]',
    heroGradient: 'bg-gradient-to-br from-[#172554] via-[#1E1B4B] to-[#0F172A]',
    cardBg: 'bg-[#0E1528]/90',
    cardMutedBg: 'bg-[#16203B]',
    accentBg: 'bg-gradient-to-r from-[#2563EB] to-[#6366F1]',
    accentText: 'text-[#60A5FA]',
    ringAccent: 'focus:border-[#3B82F6] focus:ring-[#3B82F6]/25',
    borderSubtle: 'border-white/[0.09]',
  },
  'amoled-black': {
    shellBg: 'bg-[#050507]',
    heroGradient: 'bg-gradient-to-br from-[#191628] via-[#11131F] to-[#09090D]',
    cardBg: 'bg-[#0E0E13]',
    cardMutedBg: 'bg-[#171722]',
    accentBg: 'bg-gradient-to-r from-[#8B5CF6] to-[#2563EB]',
    accentText: 'text-[#C4B5FD]',
    ringAccent: 'focus:border-[#8B5CF6] focus:ring-[#8B5CF6]/25',
    borderSubtle: 'border-white/[0.09]',
  },
};
