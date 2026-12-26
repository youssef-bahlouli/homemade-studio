import manifest from '../../../downloads/manifest.json';

export interface DownloadFile {
  name: string;
  system: string;
  size: number;
  updated: string;
  sha256: string;
  url: string;
}

const files = manifest.projects as Record<string, DownloadFile[]>;

/** Files found in downloads/<project id>/ at build time. */
export const downloadsFor = (projectId: string): DownloadFile[] => files[projectId] ?? [];

export const megabytes = (bytes: number) => Math.max(bytes / 1_000_000, 0.1).toFixed(1);
