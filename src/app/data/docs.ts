import { Content, DocId, DocText } from '../i18n/types';

/** The order of the guides. Their text is in src/app/i18n/, under docText. */
export const DOC_GROUPS: { id: keyof Content['docGroups']; pages: DocId[] }[] = [
  { id: 'start', pages: ['intro', 'install-android'] },
  { id: 'projects', pages: ['flousi', 'notes', 'check', 'tabayyano', 'tranzit', 'kotlib'] },
];

export const DOC_IDS = DOC_GROUPS.flatMap((g) => g.pages);

export const isDocId = (id: string): id is DocId => (DOC_IDS as string[]).includes(id);

/** Ignores case, Arabic diacritics and letter variants, so a search finds what people really type. */
export const fold = (value: string) =>
  value
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640\u200E]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');

/** Plain text of a guide, used by the docs search. */
export const docPlainText = (page: DocText, name: string) =>
  fold(
    [
      name,
      page.title,
      page.intro,
      ...page.sections.flatMap((s) => [
        s.title,
        ...s.blocks.flatMap((b) => ('items' in b ? b.items : [b.text])),
      ]),
    ].join(' '),
  );
