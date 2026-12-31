export type Block =
  | { kind: 'text'; text: string }
  | { kind: 'list' | 'steps'; items: string[] }
  | { kind: 'note'; text: string };

export interface DocSection {
  id: string;
  title: string;
  blocks: Block[];
}

export interface DocText {
  title: string;
  intro: string;
  sections: DocSection[];
}

export interface TitledText {
  title: string;
  text: string;
}

export interface ProjectText {
  tagline: string;
  description: string;
  /** The longer story, one string per paragraph. */
  about: string[];
  priceNote?: string;
  connectionNote: string;
  /** One visible caption per screenshot, in the order of `shots` in data/projects.ts. */
  shots: string[];
  features: TitledText[];
}

export type ProjectId = 'flousi' | 'notes' | 'check' | 'tabayyano' | 'tranzit' | 'kotlib';
export type DocId = 'intro' | 'install-android' | ProjectId;
export type LongField = 'goal' | 'useCases' | 'requirements' | 'role';

/** Everything a visitor can read. Each language file must provide all of it, or the build fails. */
export interface Content {
  tagline: string;
  meta: string;
  skip: string;
  menu: string;
  close: string;
  language: string;
  mainNav: string;
  docsNav: string;
  backToSite: string;
  docsBrand: string;
  nav: { projects: string; downloads: string; docs: string; team: string; work: string };
  docGroups: { start: string; projects: string };
  pricing: Record<'free' | 'subscription' | 'license' | 'tba', string>;
  connection: Record<'offline' | 'online' | 'both', string>;
  /** Names of devices and languages that differ from the English ones. */
  names: Record<string, string>;
  /** Placed between items of a list. */
  comma: string;
  megabytes: string;
  home: {
    title: string;
    lead: string;
    seeProjects: string;
    workWithUs: string;
    howTitle: string;
    how: TitledText[];
    askTitle: string;
    ask: string;
    prepare: string;
  };
  projects: {
    title: string;
    lead: string;
    filterLabel: string;
    all: string;
    offline: string;
    count: string;
  };
  project: {
    askLicense: string;
    licenseSubject: string;
    download: string;
    soon: string;
    guide: string;
    about: string;
    gallery: string;
    glance: string;
    price: string;
    connection: string;
    runsOn: string;
    languages: string;
    version: string;
    does: string;
    /** Under the price of every free app. */
    freeNote: string;
    /** Under the price of every paid app without its own priceNote. */
    paidNote: string;
    /** Changing an app for someone is separate paid work. */
    custom: { title: string; text: string; action: string };
  };
  downloads: { title: string; lead: string; steps: string; soon: string };
  team: {
    title: string;
    lead: string;
    leadTitle: string;
    leadText: string;
    membersTitle: string;
    doTitle: string;
    do: TitledText[];
    valueTitle: string;
    value: string;
  };
  docs: {
    search: string;
    searchLabel: string;
    results: string;
    none: string;
    onThisPage: string;
    more: string;
    previous: string;
    next: string;
  };
  notFound: { title: string; lead: string };
  work: {
    title: string;
    lead: string;
    rulesTitle: string;
    rules: TitledText[];
    detailTitle: string;
    weakTitle: string;
    weak: string;
    goodTitle: string;
    good: string;
    /** The notice above the form: what is agreed is what gets built. */
    notice: TitledText;
    briefTitle: string;
    required: string;
    name: string;
    nameError: string;
    email: string;
    emailError: string;
    platforms: string;
    platformsError: string;
    long: Record<LongField, { label: string; hint: string }>;
    longEmpty: string;
    /** {n} is the number of missing characters. */
    longShort: string;
    budget: string;
    budgetHint: string;
    budgetError: string;
    deadline: string;
    deadlineError: string;
    agree: string;
    agreeError: string;
    whatsapp: string;
    openEmail: string;
    copy: string;
    noteWhatsapp: string;
    noteEmail: string;
    noteSend: string;
    invalid: string;
    whatsappOpened: string;
    emailOpened: string;
    emailOpenedCopied: string;
    paste: string;
    pasteBody: string;
    tooLong: string;
    copied: string;
    copyBlocked: string;
    /** {name} is the client. */
    subject: string;
    from: string;
    runsOn: string;
    neededBy: string;
  };
  projectText: Record<ProjectId, ProjectText>;
  docText: Record<DocId, DocText>;
}

export const text = (t: string): Block => ({ kind: 'text', text: t });
export const list = (...items: string[]): Block => ({ kind: 'list', items });
export const steps = (...items: string[]): Block => ({ kind: 'steps', items });
export const note = (t: string): Block => ({ kind: 'note', text: t });
export const section = (id: string, title: string, ...blocks: Block[]): DocSection => ({
  id,
  title,
  blocks,
});
export const pair = (title: string, t: string): TitledText => ({ title, text: t });
