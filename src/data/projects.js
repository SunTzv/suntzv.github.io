export const projects = [
  {
    id: 'untitled',
    title: 'untitled',
    group: 'Music',
    status: 'Private · in progress',
    tagline: 'A personal music ecosystem — phone and desktop.',
    description: [
      'untitled pairs an offline-first Android music player and journal with a desktop companion that keeps a local collection tagged, organised, and in sync.',
      'The Android app is built with Flutter and Kotlin on AndroidX Media3, backed by a local Drift/SQLite library. It includes background playback, synchronized .lrc lyrics with Devanagari support, Lyric of the Day, Guess the Song, an encrypted journal protected by Android Keystore and AES-256-GCM, looping Canvas clips, a native home-screen widget, and a wireless audio/lyrics transfer bridge.',
      'The desktop companion handles the library side: metadata, artists, album art, lyrics, verification, and editing. It moves music and lyrics to the phone over USB ADB or Wi-Fi, without relying on cloud storage.'
    ],
    stack: ['Flutter', 'Kotlin', 'Media3', 'Drift / SQLite', 'Python'],
    links: []
  },
  {
    id: 'pratibimb',
    title: 'Pratibimb',
    group: 'Browser',
    status: 'Live',
    tagline: 'Your browser finally has the same energy as your desktop.',
    description: [
      'Pratibimb is a Chromium extension that syncs a Windows or Linux desktop wallpaper to the New Tab page. The entire interface rebuilds itself around the current wallpaper, from lighting and glass surfaces to the search bar and weather.',
      'A small C++ bridge reads the wallpaper from the desktop and passes it to the extension without background polling. A one-click installer handles the Windows registry and AppData setup, while Linux uses a CLI setup.'
    ],
    stack: ['Chromium', 'C++', 'JavaScript', 'PowerShell', 'Shell'],
    links: [
      { label: 'Live', href: 'https://suntzv.github.io/pratibimb/' },
      { label: 'Source', href: 'https://github.com/SunTzv/pratibimb' }
    ]
  },
  {
    id: 'pdfilter',
    title: 'PDFilter',
    group: 'Browser',
    status: 'Live',
    tagline: 'Apply filters to a PDF without uploading it anywhere.',
    description: [
      'PDFilter is a browser-based PDF editor for changing how a document looks before exporting it. Presets cover invert/dark mode, grayscale, sepia, warm, and cool, with controls for light, colour, tone, detail, sharpness, and blur.',
      'Everything runs locally in the browser. The PDF is never sent to a server, and the exported file keeps its original page proportions.'
    ],
    stack: ['JavaScript', 'React', 'Vite', 'PDF'],
    links: [
      { label: 'Live', href: 'https://pdfilter.surge.sh/' },
      { label: 'Source', href: 'https://github.com/SunTzv/PDFilter' }
    ]
  },
  {
    id: 'lineal',
    title: 'lineal',
    group: 'Browser',
    status: 'Private · almost done',
    tagline: 'A Zen Browser build with the rest of the ecosystem inside it.',
    description: [
      'lineal is a custom Zen Browser build with Pratibimb and untitled built directly into the browsing experience. The wallpaper sync and the untitled music engine become part of the browser instead of separate tools.',
      'It is private for now and close to finished. No public link or demo yet.'
    ],
    stack: ['Zen Browser', 'Firefox', 'Pratibimb', 'untitled'],
    links: []
  },
  {
    id: 'adbduct',
    title: 'adbduct',
    group: 'Android automation',
    status: 'Building now',
    tagline: 'ADB + Abduct + USB Duct. A terminal-first way to control a phone.',
    description: [
      'adbduct is a Rust terminal tool built around ADB. It opens in a live typing mode that forwards keystrokes to the focused field on the phone, with Vim-style modal commands for opening apps, wireless ADB, screenshots, pushing and pulling files, installing APKs, checking latency, and more.',
      'It also has a persistent shell mode, tab completion, shell completions, and JSONL session logs that redact live-typed text by default. It is being built now and has no public release yet.'
    ],
    stack: ['Rust', 'ADB', 'CLI'],
    links: []
  },
  {
    id: 'punlock',
    title: 'punlock',
    group: 'Android automation',
    status: 'Live',
    tagline: 'Press the power button. The phone unlocks.',
    description: [
      'punlock is a lightweight C daemon that listens for the physical power button over ADB and unlocks the phone with a PIN from a local .env file. It waits inside adb wait-for-device at 0% idle CPU and resolves the real power-key input node so touchscreen and fingerprint events do not wake the loop.',
      'It ignores screen-off presses to avoid typing a PIN into an open app, yields when audioshare-more is running its setup, and uses roughly 2 MB of RAM. A systemd user service keeps it running in the background.'
    ],
    stack: ['C', 'ADB', 'Linux', 'systemd'],
    links: [{ label: 'Source', href: 'https://github.com/SunTzv/punlock' }]
  },
  {
    id: 'audioshare-more',
    title: 'audioshare-more',
    group: 'Android automation',
    status: 'Live',
    tagline: 'Plug in the phone, run one command, get audio.',
    description: [
      'audioshare-more is a one-command wrapper around Audio Share and its as-cmd client. It detects the active USB tethering interface, wakes and unlocks the phone, opens Audio Share, enters the detected IP, starts playback, clears the app from Recents, and turns the screen off.',
      'The result is phone audio over USB with no repeated unlocking, typing, or tapping. The ADB tap coordinates are tuned for a 1080×2400 screen and can be adjusted in start.sh.'
    ],
    stack: ['Shell', 'ADB', 'Linux', 'Audio Share'],
    links: [{ label: 'Source', href: 'https://github.com/SunTzv/audioshare-more' }]
  },
  {
    id: 'the-moyai-ribbon',
    title: 'the-moyai-ribbon',
    group: 'Webgames',
    status: 'Webgame',
    tagline: 'Classified 🗿🎀 business.',
    description: [
      'A browser webgame hosted on GitHub Pages. Classified 🗿🎀 business — open the game and see for yourself.'
    ],
    stack: ['JavaScript', 'Browser', 'GitHub Pages'],
    links: [
      { label: 'Play', href: 'https://rishabhpandey.is-a.dev/the-moyai-ribbon/' },
      { label: 'Source', href: 'https://github.com/SunTzv/the-moyai-ribbon' }
    ]
  },
  {
    id: 'son-zoo',
    title: 'son-zoo',
    group: 'Webgames',
    status: 'Webgame',
    tagline: 'Tried to copy neal.fun. Got pretty close. Ran out of ideas.',
    description: [
      'A browser webgame that started as an attempt to copy neal.fun. The attempt got pretty close, but the game-idea well eventually ran dry.',
      'The old Vercel deployment is offline, so the source is the reliable way in for now.'
    ],
    stack: ['JavaScript', 'Browser'],
    links: [{ label: 'Source', href: 'https://github.com/SunTzv/son-zoo' }]
  }
];
