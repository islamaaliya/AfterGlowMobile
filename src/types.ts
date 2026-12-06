export type PageId = 'today' | 'move' | 'breathe' | 'journal' | 'support' | 'learn';
export type Mood = 'Overwhelmed' | 'Low' | 'Mixed' | 'Okay' | 'Hopeful';
export type ResourceCategory = 'india' | 'peer' | 'learn';
export type PracticeId = 'walk' | 'shoulders';

export interface JournalEntry {
  id: string;
  at: string;
  prompt: string;
  text: string;
}

export interface AppState {
  version: 2;
  persist: boolean;
  entries: JournalEntry[];
  day: string;
  mood: Mood | '';
  checklist: DailyChecklist;
}

export interface ChecklistItem {
  id: string;
  text: string;
}

export interface ChecklistSet {
  id: string;
  items: [ChecklistItem, ChecklistItem, ChecklistItem, ChecklistItem];
}

export interface ChecklistCatalog {
  version: number;
  sets: ChecklistSet[];
}

export interface DailyChecklist {
  date: string;
  catalogVersion: number;
  setId: string;
  items: ChecklistItem[];
  completedItemIds: string[];
}

export interface Resource {
  title: string;
  tag: string;
  category: ResourceCategory;
  text: string;
  url: string;
  label: string;
  phone?: string;
}

export interface ExternalLink {
  url: string;
  label: string;
}

export interface Article {
  title: string;
  paragraphs?: string[];
  items?: string[];
  link?: ExternalLink;
  urgent?: boolean;
}
