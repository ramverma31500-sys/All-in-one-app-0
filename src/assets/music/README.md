# My Music Offline Asset Folder

Drop your `.mp3`, `.wav`, `.m4a`, `.aac`, `.ogg`, or `.flac` audio files directly into this folder (or inside category subfolders) to bundle them offline for every user who installs the app:

- `src/assets/music/<AudioFile>.mp3` -> Category: `General`
- `src/assets/music/Devotional/<AudioFile>.mp3` -> Category: `Devotional`
- `src/assets/music/Lofi/<AudioFile>.mp3` -> Category: `Lofi`
- `src/assets/music/Instrumental/<AudioFile>.mp3` -> Category: `Instrumental`

Optional matching cover images (same base filename, `.jpg` / `.png` / `.webp`) in the same folder are automatically paired if the MP3 does not already have embedded ID3 cover art.
