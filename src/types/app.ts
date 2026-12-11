export type AppRoute =
  | 'home'
  | 'dashboard'
  | 'notes'
  | 'music'
  | 'my-music'
  | 'flashlight'
  | 'clock'
  | 'time-tools'
  | 'time-stopwatch'
  | 'time-timer'
  | 'time-alarm'
  | 'time-world-clock'
  | 'states'
  | 'timber-calculator'
  | 'timber-gallery'
  | 'all-calculator'
  | 'qr-code'
  | 'typing'
  | 'fancy-text'
  | 'color-studio'
  | 'voice-recorder'
  | 'ilovepdf'
  | 'vault'
  | 'profile'
  | 'settings'
  | 'edit-profile'
  | 'about'
  | 'version'
  | 'faq'
  | 'guide'
  | 'privacy'
  | 'terms'
  | 'storage'
  | 'download-app'
  | 'share'
  | 'rate'
  | 'reset-app';

export type ThemeMode = 'light' | 'dark' | 'system';

export type ThemeAccentId =
  | 'lime'
  | 'mint'
  | 'sky'
  | 'lavender'
  | 'peach'
  | 'rose'
  | 'amber'
  | 'teal';

export type ThemeSoftness = 'normal' | 'soft';

export type ClockFormat = '12h' | '24h';

export type NoteColor =
  | 'default'
  | 'lime'
  | 'sky'
  | 'amber'
  | 'rose'
  | 'lavender';

export interface NoteRecord {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  isPinned: boolean;
  isFavorite: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface SongRecord {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  mimeType: string;
  fileName: string;
  size: number;
  artworkDataUrl?: string;
  blob: Blob;
  isFavorite: boolean;
  addedAt: number;
  lastPlayedAt?: number;
}

export type SongMetadata = Omit<SongRecord, 'blob'>;

export interface ActivityItem {
  id: string;
  type: 'music' | 'voice' | 'note' | 'flashlight' | 'clock' | 'states' | 'timber' | 'calculator' | 'pdf' | 'vault' | 'profile' | 'system';
  title: string;
  detail: string;
  timestamp: number;
}

export interface VoiceRecordingRecord {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  duration: number;
  originalBlob: Blob;
  cleanedBlob?: Blob | null;
  noiseReducedOnRecord: boolean;
  activeVersion: 'original' | 'cleaned';
  waveformPeaks: number[];
}

export interface SavedPdfRecord {
  id: string;
  title: string;
  kind: 'img-to-pdf' | 'text-to-pdf';
  pageCount: number;
  headerText?: string;
  htmlContent?: string;
  pagesHtml?: string[];
  previewDataUrls: string[];
  createdAt: number;
}

export interface IndianState {
  id: string;
  name: string;
  capital: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast';
  languages: string[];
  formed: string;
  areaKm2: string;
  highlight: string;
  description: string;
  famousPlaces: string[];
}

export interface UserPreferences {
  onboardingCompleted: boolean;
  permissionsCompleted: boolean;
  userName: string;
  avatarDataUrl: string;
  themeMode: ThemeMode;
  themeAccent: ThemeAccentId;
  themeSoftness: ThemeSoftness;
  clockFormat: ClockFormat;
  guideCompleted: boolean;
}
