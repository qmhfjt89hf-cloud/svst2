export type BlockType =
  | 'hero'
  | 'names'
  | 'date'
  | 'venue'
  | 'story'
  | 'gallery'
  | 'rsvp'
  | 'countdown'
  | 'quote'
  | 'divider'
  | 'footer'
  | 'schedule';

export interface Block {
  id: string;
  type: BlockType;
  props: Record<string, any>;
}

export interface Theme {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  fontHeading: string;
  fontBody: string;
  fontAccent: string;
}

export interface Invitation {
  id: string;
  name: string;
  blocks: Block[];
  theme: Theme;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  previewGradient: string;
  invitation: Invitation;
}

export type Page = 'landing' | 'templates' | 'editor' | 'preview';
