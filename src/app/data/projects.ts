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

/** Both languages by default: name-en.webp and name-ar.webp. */
const shot = (name: string, height = 1421): Shot => ({
  src: `/projects/${name}-en.webp`,
  width: 640,
  height,
  arabic: `/projects/${name}-ar.webp`,
});

/** One picture for every language. */
const single = (name: string, height: number): Shot => ({
  src: `/projects/${name}.webp`,
  width: 640,
  height,
});

export const PROJECTS: Project[] = [
  {
    id: 'flousi',
    name: 'Flousi',
    nativeName: 'فلوسي',
    icon: '/projects/flousi-icon.webp',
    shots: [
      shot('flousi-home'),
      shot('flousi-stats'),
      shot('flousi-planned'),
      shot('flousi-calc'),
      shot('flousi-income'),
    ],
    pricing: 'license',
    connection: 'offline',
    runsOn: ['Android', 'Windows', 'Web'],
    languages: ['English', 'Arabic'],
    version: '1.16',
  },
  {
    id: 'notes',
    name: 'Notes++',
    icon: '/projects/notes-icon.webp',
    shots: [shot('notes-home'), shot('notes-page'), shot('notes-insert')],
    pricing: 'license',
    connection: 'offline',
    runsOn: ['Android', 'Windows', 'Web'],
    languages: ['English', 'Arabic'],
    version: '1.1',
  },
  {
    id: 'check',
    name: 'Check',
    icon: '/projects/check-icon.webp',
    shots: [shot('check-today'), shot('check-timeline'), shot('check-week'), shot('check-project')],
    pricing: 'license',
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
    shots: [shot('tabayyano-search'), shot('tabayyano-hadith'), shot('tabayyano-browse')],
    pricing: 'free',
    connection: 'both',
    runsOn: ['Android'],
    languages: ['Arabic', 'English'],
    version: '1.0.3',
  },
  {
    id: 'tranzit',
    name: 'Tranzit',
    icon: '/projects/tranzit-icon.webp',
    shots: [
      shot('tranzit-month', 1385),
      shot('tranzit-entries', 1385),
      shot('tranzit-trips', 1385),
    ],
    pricing: 'license',
    connection: 'offline',
    runsOn: ['Android'],
    languages: ['English', 'Arabic'],
    version: '1.0',
  },
  {
    id: 'kotlib',
    name: 'Kotlib',
    icon: '/projects/kotlib-icon.svg',
    shots: [
      shot('kotlib-tokens', 1398),
      single('kotlib-brand', 1398),
      single('kotlib-overlays', 1398),
      single('kotlib-emoji', 1398),
    ],
    pricing: 'license',
    connection: 'offline',
    runsOn: ['Android', 'iOS', 'Web', 'Windows', 'macOS', 'Linux'],
    languages: ['English', 'Arabic'],
    version: '0.4',
  },
];

export const projectById = (id: string) => PROJECTS.find((p) => p.id === id);
