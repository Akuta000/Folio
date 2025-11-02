
export type SpreadId = 'cover' | 'foreword' | 'toc' | 'section1' | 'section2' | 'section3' | 'section4' | 'section5' | 'constellation' | 'afterword' | 'literaryLayout' | 'epistolaryLayout';

export interface Spread {
  id: SpreadId;
  title: string;
}