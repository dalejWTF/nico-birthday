export interface LetterBase {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  date: string;
  coverImage: string;
}

export interface PublicLoveLetter extends LetterBase {
  access: "public";
  introduction: string;
  content: LetterContentBlock[];
  finalPhrase?: string;
}

export interface SecretLoveLetter extends LetterBase {
  access: "secret";
  secretId: string;
}

export type LoveLetter =
  | PublicLoveLetter
  | SecretLoveLetter;

export type LetterContentBlock =
  | TextContentBlock
  | TimelineContentBlock
  | VideoContentBlock
  | GalleryContentBlock
  | RelationshipCounterContentBlock
  | AudioContentBlock
  | ReasonsContentBlock
  | MemoryMapContentBlock
  | PromisesContentBlock;

export interface TextContentBlock {
  id: string;
  type: "text";
  paragraphs: string[];
}

export interface TimelineContentBlock {
  id: string;
  type: "timeline";
  title: string;
  description?: string;
  items: TimelineItem[];
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
  image?: string;
}

export interface VideoContentBlock {
  id: string;
  type: "video";
  title: string;
  description?: string;
  src: string;
  poster?: string;
  mimeType?: "video/mp4" | "video/webm";
  caption?: string;
}

export interface GalleryContentBlock {
  id: string;
  type: "gallery";
  variant: "grid" | "carousel" | "chat";
  title: string;
  description?: string;
  images: GalleryImage[];
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  rotation?: 0 | 90 | 180 | 270;
  fit?: "auto" | "contain" | "cover";
}

export interface RelationshipCounterContentBlock {
  id: string;
  type: "relationship-counter";
  title: string;
  description?: string;
  startDate: string;
  finalPhrase?: string;
}

export interface AudioContentBlock {
  id: string;
  type: "audio";
  title: string;
  description?: string;
  src: string;
  poster?: string;
  finalMessage?: string;
}

export interface ReasonItem {
  id: string;
  text: string;
}

export interface ReasonsContentBlock {
  id: string;
  type: "reasons";
  title: string;
  description?: string;
  reasons: ReasonItem[];
  completionMessage?: string;
}

export interface MemoryPoint {
  id: string;
  date: string;
  title: string;
  place: string;
  description: string;
  image?: string;
}

export interface MemoryMapContentBlock {
  id: string;
  type: "memory-map";
  title: string;
  description?: string;
  memories: MemoryPoint[];
}

export interface PromiseItem {
  id: string;
  title: string;
  description: string;
}

export interface PromisesContentBlock {
  id: string;
  type: "promises";
  title: string;
  description?: string;
  promises: PromiseItem[];
  closingMessage?: string;
}