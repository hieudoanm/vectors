import type { Metadata } from 'next';
import type { FC } from 'react';

import {
  PiAppleLogo,
  PiBrain,
  PiGoogleChromeLogo,
  PiCode,
  PiFileZip,
  PiLinuxLogo,
  PiPuzzlePiece,
  PiTerminal,
  PiWindowsLogo,
} from 'react-icons/pi';

import { FaFirefox } from 'react-icons/fa';

import { SiJetbrains } from 'react-icons/si';
import DownloadsTemplate from '@/components/templates/DownloadsTemplate';
import type { DownloadCell } from '@/components/templates/DownloadsTemplate';

export const metadata: Metadata = {
  title: 'Downloads',
  description:
    'Download vectors — raster to SVG tracing, offline — for macOS, Windows, and Linux.',
  alternates: { canonical: '/downloads/' },
};

const GITHUB = 'https://github.com/hieudoanm/vectors';
const RELEASES = `${GITHUB}/releases/latest/download`;
const RELEASE_PAGE = `${GITHUB}/releases/latest`;
const INSTALL_SH = `curl -fsSL ${GITHUB}/raw/master/scripts/install.sh`;

const CLI: DownloadCell[] = [
  {
    name: 'macOS (Silicon)',
    icon: PiAppleLogo,
    desc: 'Apple Silicon Macs — M1 and later.',
    assets: [
      {
        label: 'Apple Silicon',
        href: `${RELEASES}/cli-vectors-aarch64-apple-darwin`,
      },
    ],
  },
  {
    name: 'macOS (Intel)',
    icon: PiAppleLogo,
    desc: 'Intel-based Macs.',
    assets: [
      { label: 'Intel', href: `${RELEASES}/cli-vectors-x86_64-apple-darwin` },
    ],
  },
  {
    name: 'Linux',
    icon: PiLinuxLogo,
    desc: 'x86_64 GNU/Linux distributions.',
    assets: [
      {
        label: 'x86_64',
        href: `${RELEASES}/cli-vectors-x86_64-unknown-linux-gnu`,
      },
      {
        label: 'ARM64',
        href: `${RELEASES}/cli-vectors-aarch64-unknown-linux-gnu`,
      },
    ],
  },
  {
    name: 'Windows',
    icon: PiWindowsLogo,
    desc: 'Windows 10/11, x86_64.',
    assets: [
      {
        label: '.exe',
        href: `${RELEASES}/cli-vectors-x86_64-pc-windows-msvc.exe`,
      },
      {
        label: 'ARM64 (.exe)',
        href: `${RELEASES}/cli-vectors-aarch64-pc-windows-msvc.exe`,
      },
    ],
  },
];

const EDITOR_EXT: DownloadCell[] = [
  {
    name: 'VS Code',
    icon: PiCode,
    desc: 'Visual Studio Code extension.',
    assets: [
      {
        label: 'VS Code (.vsix)',
        href: `${RELEASES}/extension-vscode-vectors.vsix`,
      },
    ],
  },
  {
    name: 'Zed',
    icon: PiTerminal,
    desc: 'Zed editor extension.',
    assets: [
      {
        label: 'Zed (.tar.gz)',
        href: `${RELEASES}/extension-zed-vectors.tar.gz`,
      },
    ],
  },
  {
    name: 'JetBrains',
    icon: SiJetbrains,
    desc: 'IntelliJ Platform plugin for JetBrains IDEs.',
    assets: [
      {
        label: 'JetBrains (.zip)',
        href: `${RELEASES}/extension-jetbrains-vectors.zip`,
      },
    ],
  },
];

const BROWSER_EXT: DownloadCell[] = [
  {
    name: 'Chrome',
    icon: PiGoogleChromeLogo,
    desc: 'Chrome / Chromium (.crx).',
    assets: [
      { label: 'v2', href: `${RELEASES}/extension-browser-vectors-v2.crx` },
      { label: 'v3', href: `${RELEASES}/extension-browser-vectors-v3.crx` },
    ],
  },
  {
    name: 'Firefox',
    icon: FaFirefox,
    desc: 'Firefox (.xpi).',
    assets: [
      { label: 'v2', href: `${RELEASES}/extension-browser-vectors-v2.xpi` },
      { label: 'v3', href: `${RELEASES}/extension-browser-vectors-v3.xpi` },
    ],
  },
  {
    name: 'Source',
    icon: PiFileZip,
    desc: 'Unpacked extension source (.zip).',
    assets: [
      { label: 'v2', href: `${RELEASES}/extension-browser-vectors-v2.zip` },
      { label: 'v3', href: `${RELEASES}/extension-browser-vectors-v3.zip` },
    ],
  },
];

const MODELS: DownloadCell[] = [];

const Downloads: FC = () => (
  <DownloadsTemplate
    title="Download vectors"
    tagline="Raster to SVG tracing as a single binary, a library, and a server — offline by design."
    releaseUrl={RELEASE_PAGE}
    sections={[
      { icon: PiTerminal, title: 'CLI', cells: CLI, dropdown: true },
      { icon: PiPuzzlePiece, title: 'Editor Extensions', cells: EDITOR_EXT },
      {
        icon: PiGoogleChromeLogo,
        title: 'Browser Extensions',
        cells: BROWSER_EXT,
      },
      ...(MODELS.length > 0
        ? [{ icon: PiBrain, title: 'Models', cells: MODELS }]
        : []),
    ]}
    panels={[
      {
        icon: PiTerminal,
        title: 'Install script',
        body: (
          <>
            Pass <code>--cli</code> (default), <code>--firefox</code>,{' '}
            <code>--chrome</code>, <code>--vscode</code>, or <code>--zed</code>{' '}
            to install the CLI binary or a browser/editor extension.
          </>
        ),
        command: INSTALL_SH,
      },
    ]}
  />
);

export default Downloads;
