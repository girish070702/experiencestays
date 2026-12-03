export interface TermsSubSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  closing?: string;
}

export interface TermsSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  closing?: string;
  subsections?: TermsSubSection[];
}
