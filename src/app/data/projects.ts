import { ProjectId } from '../i18n/types';

export type Pricing = 'free' | 'subscription' | 'license' | 'tba';
export type Connection = 'offline' | 'online' | 'both';

export interface Shot {
  src: string;
  width: number;
  height: number;
  /** Shown instead when the site is in Arabic or Darija. */
  arabic?: string;
}

/** The facts about a project. What visitors read is in src/app/i18n/, under the same id. */
export interface Project {
  /** Also the folder name in downloads/ and the docs page id. */
  id: ProjectId;
  name: string;
  nativeName?: string;
  icon: string;
  shots: Shot[];
  pricing: Pricing;
  connection: Connection;
  runsOn: string[];
  languages: string[];
  version: string;
}

const shot = (name: string, width = 640, height = 1421, arabic = false): Shot => ({
  src: `/projects/${name}.webp`,
  width,
  height,
  arabic: arabic ? `/projects/${name}-ar.webp` : undefined,
});

export const PROJECTS: Project[] = [
  {
    id: 'flousi',
    name: 'Flousi',
    nativeName: 'فلوسي',
    icon: '/projects/flousi-icon.webp',
    shots: [shot('flousi-1'), shot('flousi-2')],
    pricing: 'tba',
    connection: 'offline',
    runsOn: ['Android', 'Windows', 'Web'],
    languages: ['English', 'Arabic'],
    version: '1.16',
  },
  {
    id: 'notes',
    name: 'Notes++',
    icon: '/projects/notes-icon.webp',
    shots: [shot('notes-1')],
    pricing: 'tba',
    connection: 'offline',
    runsOn: ['Android', 'Windows', 'Web'],
    languages: ['English', 'Arabic'],
    version: '1.1',
  },
  {
    id: 'check',
    name: 'Check',
    icon: '/projects/check-icon.webp',
    shots: [shot('check-1'), shot('check-2')],
    pricing: 'tba',
    connection: 'both',
    runsOn: ['Android'],
    languages: ['English', 'Arabic'],
    version: '0.3',
  },
  {
    id: 'tabayyano',
    name: 'Tabayyano',
    nativeName: 'تبيّنوا',
    icon: '/projects/tabayyano-icon.webp',
    shots: [shot('tabayyano-1', 640, 1351)],
    pricing: 'tba',
    connection: 'both',
    runsOn: ['Android'],
    languages: ['Arabic', 'English'],
    version: '1.0.4',
  },
  {
    id: 'tranzit',
    name: 'Tranzit',
    icon: '/projects/tranzit-icon.webp',
    shots: [shot('tranzit-1', 390, 844, true)],
    pricing: 'free',
    connection: 'offline',
    runsOn: ['Android'],
    languages: ['English', 'Arabic'],
    version: '1.0',
  },
  {
    id: 'kotlib',
    name: 'Kotlib',
    icon: '/projects/kotlib-icon.svg',
    shots: [shot('kotlib-1', 640, 1398, true)],
    pricing: 'license',
    connection: 'offline',
    runsOn: ['Android', 'iOS', 'Web', 'Windows', 'macOS', 'Linux'],
    languages: ['English', 'Arabic'],
    version: '0.4',
  },
];

export const projectById = (id: string) => PROJECTS.find((p) => p.id === id);
