// Shape of one entry in src/data/works.json (context.md section 9).
import data from '../data/works.json';
import type { Lang } from '../i18n';

type Text = Record<Lang, string>;

export interface Work {
  id: string;
  category: 'campaign' | 'video' | 'case-study' | 'client-logo';
  client?: Text & { public: boolean };
  title: Text;
  summary?: Text;
  caseStudy?: { goal?: Text; done?: Text; result?: Text };
  thumbnail: string;
  youtubeId?: string;
  vertical?: boolean; // true for 9:16 videos
  uploadDate?: string; // "2027-01-31", needed for video search results
  link?: string;
}

export const works = data as unknown as Work[];

/** The client name, only when the client agreed to be named. */
export const clientName = (work: Work, lang: Lang) =>
  work.client?.public ? work.client[lang] : undefined;
