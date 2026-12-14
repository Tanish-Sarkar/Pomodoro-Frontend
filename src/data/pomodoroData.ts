export interface SceneBackground {
  id: number;
  world: string;
  title: string;
  vibe: string;
  src: string;
  accent: string;
}

export const GITHUB_REPO_URL = "https://github.com/Tanish-Sarkar/Pomodoro";
export const GITHUB_RELEASES_URL =
  "https://github.com/Tanish-Sarkar/Pomodoro/releases/latest";
export const GITHUB_ISSUES_URL =
  "https://github.com/Tanish-Sarkar/Pomodoro/issues";

export const SCENE_BACKGROUNDS: SceneBackground[] = [
  {
    id: 0,
    world: "1-1",
    title: "Golden Mesa Highway",
    vibe: "Warm dusk · Cruise into deep work",
    src: "/backgrounds/scene-1-desert-road.jpg",
    accent: "#f59e0b",
  },
  {
    id: 1,
    world: "1-2",
    title: "Starlight Camper",
    vibe: "Campfire crackle · Late-night sprints",
    src: "/backgrounds/scene-2-starry-camp.jpg",
    accent: "#38bdf8",
  },
  {
    id: 2,
    world: "1-3",
    title: "Lantern Bamboo River",
    vibe: "Midnight calm · Quiet flow state",
    src: "/backgrounds/scene-3-lantern-river.jpg",
    accent: "#fbbf24",
  },
  {
    id: 3,
    world: "1-4",
    title: "Rainy Konbini Corner",
    vibe: "Soft drizzle · Neon lo-fi focus",
    src: "/backgrounds/scene-4-rainy-konbini.jpg",
    accent: "#34d399",
  },
  {
    id: 4,
    world: "1-5",
    title: "Woodland Tram Stop",
    vibe: "Morning breeze · Fresh 25-min quest",
    src: "/backgrounds/scene-5-forest-tram.jpg",
    accent: "#ef4444",
  },
  {
    id: 5,
    world: "1-6",
    title: "Harbor Shade Bench",
    vibe: "Breathing room · Peaceful break",
    src: "/backgrounds/scene-6-bay-bench.jpg",
    accent: "#fb7185",
  },
];

export const APP_BUILTIN_BACKGROUNDS: string[] = [
  "/app-backgrounds/0_0.png",
  "/app-backgrounds/1_0.png",
  "/app-backgrounds/2_0.png",
  "/app-backgrounds/3_0.png",
  "/app-backgrounds/4_0.png",
  "/app-backgrounds/5_0.png",
];

export interface PlatformDownload {
  id: string;
  os: string;
  arch: string;
  archive: string;
  runStep: string;
  note: string;
  badge: string;
  color: string;
}

export const PLATFORM_DOWNLOADS: PlatformDownload[] = [
  {
    id: "windows",
    os: "Windows",
    arch: "x64",
    archive: "LittlePomodoro-windows-x64.zip",
    runStep: "Extract the zip & open LittlePomodoro.exe",
    note: "Portable executable · Includes Pomodoro.bat & CLI .cmd launchers",
    badge: "WIN64",
    color: "#38bdf8",
  },
  {
    id: "macos",
    os: "macOS",
    arch: "Apple Silicon",
    archive: "LittlePomodoro-macos-arm64.zip",
    runStep: "Extract the zip & open LittlePomodoro.app",
    note: "Native ARM64 bundle · No Python installation required",
    badge: "MACOS",
    color: "#f472b6",
  },
  {
    id: "linux",
    os: "Linux",
    arch: "x64 (X11)",
    archive: "LittlePomodoro-linux-x64.tar.gz",
    runStep: "tar -xzf LittlePomodoro-linux-x64.tar.gz && ./LittlePomodoro",
    note: "Targets x86-64 desktop environments with X11 support",
    badge: "LINUX",
    color: "#4ade80",
  },
];

export const APP_FEATURES = [
  {
    world: "STAGE 01",
    title: "Pomodoro + Countdown",
    description:
      "Switch effortlessly between classic FOCUS/BREAK auto-cycling sessions and a one-off TIMER countdown up to 1,440 minutes.",
    tag: "Dual Mode",
    color: "#ef4444",
  },
  {
    world: "STAGE 02",
    title: "Always-On-Top Draggable Pill",
    description:
      "Keep the compact floating pill tucked in a corner with a live shrinking progress ring. Click to expand, right-click for quick actions.",
    tag: "Zero Clutter",
    color: "#f7c844",
  },
  {
    world: "STAGE 03",
    title: "Cross-Fading Scenery",
    description:
      "Built-in illustrated backgrounds gently cross-fade every minute to give your eyes a calm, living horizon while you work.",
    tag: "60fps Blend",
    color: "#38bdf8",
  },
  {
    world: "STAGE 04",
    title: "Local Session Log & Bell",
    description:
      "Stores up to 100 completed sessions locally in ~/.little_pomodoro.json, shows your 5 most recent runs, and rings the system bell.",
    tag: "100% Private",
    color: "#4ade80",
  },
];
