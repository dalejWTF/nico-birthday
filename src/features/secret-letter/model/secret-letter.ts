export interface SecretLetterContent {
  id: string;
  title: string;
  date: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  postscript?: string;
}