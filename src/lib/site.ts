/** Shared links and content for the OpenROM website. */

export const SITE = {
  name: 'OpenROM',
  tagline: 'Universal Retro Gaming Toolkit',
  description:
    'OpenROM converts, patches, audits and organises ROM libraries — offline, private and cross-platform. One toolkit for every retro gaming job.',
  url: 'https://openrom.dpdns.org',
  github: 'https://github.com/M5Devs/OpenROM',
  discord: 'https://discord.gg/FYEjpcFYXc',
  docs: 'https://docs.openrom.dpdns.org/',
  marketplace: 'https://store.openrom.dpdns.org/',
  download: 'https://store.openrom.dpdns.org/download',
  releases: 'https://github.com/M5Devs/OpenROM/releases/latest',
} as const;

/** Store redirects resolve the newest release asset at request time. */
export const DOWNLOADS = {
  windowsSetup: 'https://store.openrom.dpdns.org/dl/windows-setup',
  windowsPortable: 'https://store.openrom.dpdns.org/dl/windows-portable',
  windowsMsix: 'https://store.openrom.dpdns.org/dl/windows-msix',
  windowsCore: 'https://store.openrom.dpdns.org/dl/windows-core',
  linuxAppImage: 'https://store.openrom.dpdns.org/dl/linux-appimage',
  linuxCore: 'https://store.openrom.dpdns.org/dl/linux-core',
  linuxCoreArm64: 'https://store.openrom.dpdns.org/dl/linux-core-arm64',
  flatpak: 'https://store.openrom.dpdns.org/dl/flatpak',
  macos: 'https://store.openrom.dpdns.org/dl/macos-arm64',
  macosCoreArm64: 'https://store.openrom.dpdns.org/dl/macos-core-arm64',
  macosCoreX64: 'https://store.openrom.dpdns.org/dl/macos-core-x86_64',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/', external: false },
  { label: 'Docs', href: SITE.docs, external: true },
  { label: 'Marketplace', href: SITE.marketplace, external: true },
  { label: 'Download', href: SITE.download, external: true },
] as const;

export type IconName =
  | 'convert'
  | 'patch'
  | 'audit'
  | 'watch'
  | 'puzzle'
  | 'trophy'
  | 'terminal'
  | 'download'
  | 'arrow-right'
  | 'github'
  | 'book'
  | 'store'
  | 'copy'
  | 'check'
  | 'discord'
  | 'menu'
  | 'home';

export interface Feature {
  icon: IconName;
  title: string;
  body: string;
  tags: string[];
}

export const FEATURES: Feature[] = [
  {
    icon: 'convert',
    title: 'Format conversion by magic bytes',
    body: 'Drop a disc image and OpenROM reads the real container from its header bytes — not the file extension — then converts to whatever your emulator or flash cart wants.',
    tags: ['CHD', 'CSO', 'ZSO', 'RVZ', 'BIN + CUE', 'WBFS'],
  },
  {
    icon: 'patch',
    title: 'Eleven patch formats, auto-detected',
    body: 'Apply and create patches without guessing the format. Headers are checked, offsets are validated, and the original file is never modified in place.',
    tags: ['IPS', 'IPS32', 'UPS', 'BPS', 'PPF', 'xdelta3', 'APS', 'EBP', 'DPS', 'SSP', 'DCP'],
  },
  {
    icon: 'audit',
    title: 'MAME and CHD auditor',
    body: 'Verify arcade sets against a MAME or Logiqx DAT: missing ROMs, bad checksums, parent and BIOS dependencies, and CHD mismatches are reported per set.',
    tags: ['MAME', 'Logiqx', 'BIOS', 'parent sets'],
  },
  {
    icon: 'watch',
    title: 'Watch folder and 1G1R',
    body: 'Point OpenROM at a drop folder and let it convert, rename and sort on arrival. 1G1R filtering keeps one region-preferred release per title, with M3U playlists for multi-disc games.',
    tags: ['No-Intro', 'Redump', '1G1R', 'M3U', 'BIN merge'],
  },
  {
    icon: 'puzzle',
    title: 'Plugins and themes',
    body: 'Extend the desktop app with .orplug plugins and restyle it with .orskin v2 themes. Browse community builds in the Marketplace, or publish your own with the builder tooling.',
    tags: ['.orplug', '.orskin v2', 'Marketplace'],
  },
  {
    icon: 'trophy',
    title: 'RetroAchievements and Hasheous',
    body: 'Streaming CRC32, MD5, SHA-1 and SHA-256 hashing identifies every file. Optional Hasheous lookups and RetroAchievements matching show what a ROM is before you touch it.',
    tags: ['CRC32', 'SHA-256', 'Hasheous', 'RetroAchievements'],
  },
  {
    icon: 'terminal',
    title: 'Headless openrom CLI',
    body: 'Every conversion, audit and patch is available from the command line, so servers, NAS boxes and CI pipelines can run the same engine the GUI uses.',
    tags: ['openrom', 'C++17', 'scripts', 'CI'],
  },
];

export interface InstallOption {
  id: string;
  platform: string;
  label: string;
  command: string;
  note: string;
  href: string;
  linkLabel: string;
}

export const INSTALL_OPTIONS: InstallOption[] = [
  {
    id: 'winget',
    platform: 'Windows',
    label: 'Winget',
    command: 'winget install M5Dev.OpenROM',
    note: 'NSIS installer, upgrades in place with winget upgrade. An unsigned MSIX is also available for Store submission.',
    href: DOWNLOADS.windowsPortable,
    linkLabel: 'Portable ZIP',
  },
  {
    id: 'homebrew',
    platform: 'macOS',
    label: 'Homebrew',
    command: 'brew tap OpenROMs/tap && brew install --cask openrom',
    note: 'Apple silicon and Intel builds in the official tap.',
    href: SITE.releases,
    linkLabel: 'All releases',
  },
  {
    id: 'linux',
    platform: 'Linux',
    label: 'Flatpak / AppImage',
    command: 'flatpak install --user OpenROM-v*.flatpak',
    note: 'Grab the Flatpak bundle or run the AppImage with no install step.',
    href: DOWNLOADS.linuxAppImage,
    linkLabel: 'AppImage',
  },
];
