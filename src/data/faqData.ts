export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  label: string;
  title: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'general',
    label: 'Category A',
    title: 'General',
    items: [
      {
        id: 'gen-1',
        question: 'Q1. What is ALL IN ONE APP?',
        answer: 'It is an application that combines multiple useful features in one place.',
      },
      {
        id: 'gen-2',
        question: 'Q2. Does this app work offline?',
        answer: 'Yes, supported features work offline after installation and initial caching.',
      },
      {
        id: 'gen-3',
        question: 'Q3. Is login required?',
        answer: 'No login is required for the core features.',
      },
      {
        id: 'gen-4',
        question: 'Q4. How can I change my name?',
        answer: 'Open Profile, select Edit Profile and save your new name.',
      },
    ],
  },
  {
    id: 'music',
    label: 'Category B',
    title: 'Music Player',
    items: [
      {
        id: 'mus-1',
        question: 'Q1. How do I add songs?',
        answer: 'Open Music Player and tap Import Music to select audio files.',
      },
      {
        id: 'mus-2',
        question: 'Q2. Where are imported songs saved?',
        answer: "Imported songs are stored locally in the device's application storage using IndexedDB.",
      },
      {
        id: 'mus-3',
        question: 'Q3. Can I play songs offline?',
        answer: 'Yes, imported and successfully saved songs can play offline.',
      },
      {
        id: 'mus-4',
        question: 'Q4. How do I create a favourite song list?',
        answer: 'Tap the heart icon on a song.',
      },
      {
        id: 'mus-5',
        question: 'Q5. How do I delete a song?',
        answer: 'Open the music library, select the song menu and tap Delete.',
      },
    ],
  },
  {
    id: 'notes',
    label: 'Category C',
    title: 'Notes',
    items: [
      {
        id: 'not-1',
        question: 'Q1. How do I create a note?',
        answer: 'Open Notes and tap the + button.',
      },
      {
        id: 'not-2',
        question: 'Q2. Are notes automatically saved?',
        answer: 'Yes, changes are automatically saved locally.',
      },
      {
        id: 'not-3',
        question: 'Q3. Can I edit old notes?',
        answer: 'Yes, open a note and edit its content.',
      },
      {
        id: 'not-4',
        question: 'Q4. How do I delete notes?',
        answer: 'Open the note menu and select Delete.',
      },
    ],
  },
  {
    id: 'flashlight',
    label: 'Category D',
    title: 'Flashlight',
    items: [
      {
        id: 'fla-1',
        question: 'Q1. How do I turn on the flashlight?',
        answer: 'Tap the flashlight icon and press ON.',
      },
      {
        id: 'fla-2',
        question: 'Q2. Why is my flashlight not working?',
        answer: 'Your device or browser may not support hardware torch control. Use the screen-light fallback if available.',
      },
    ],
  },
  {
    id: 'clock',
    label: 'Category E',
    title: 'Clock',
    items: [
      {
        id: 'clk-1',
        question: 'Q1. Does the clock update automatically?',
        answer: 'Yes, it updates every second.',
      },
      {
        id: 'clk-2',
        question: 'Q2. Can I change the clock format?',
        answer: 'Yes, select 12-hour or 24-hour format in settings.',
      },
      {
        id: 'clk-3',
        question: 'Q3. Can I use full-screen clock?',
        answer: 'Yes, open Clock and select Full Screen.',
      },
    ],
  },
  {
    id: 'profile',
    label: 'Category F',
    title: 'Profile & Settings',
    items: [
      {
        id: 'pro-1',
        question: 'Q1. How do I change the theme?',
        answer: 'Open Settings and choose Light Mode or Dark Mode.',
      },
      {
        id: 'pro-2',
        question: 'Q2. How do I change my profile picture?',
        answer: 'Open Profile and select Edit Profile.',
      },
      {
        id: 'pro-3',
        question: 'Q3. How do I reset the app?',
        answer: 'Open Settings and choose Reset App. Confirm before deleting data.',
      },
      {
        id: 'pro-4',
        question: 'Q4. Will resetting delete my notes and music?',
        answer: 'Resetting app data can permanently delete locally stored notes and imported music. A confirmation warning is always shown first.',
      },
    ],
  },
  {
    id: 'storage',
    label: 'Category G',
    title: 'Offline Storage',
    items: [
      {
        id: 'sto-1',
        question: 'Q1. Where is my data stored?',
        answer: 'App data is stored locally in browser/device application storage.',
      },
      {
        id: 'sto-2',
        question: 'Q2. Will my data remain after closing the app?',
        answer: 'Yes, as long as the application storage is retained and not cleared by the user or operating system.',
      },
      {
        id: 'sto-3',
        question: 'Q3. Does the app upload my personal music?',
        answer: 'No, the core music import feature stores files locally and does not upload them.',
      },
    ],
  },
];
