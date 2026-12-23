export type LangCode = 'en' | 'es' | 'de' | 'fr' | 'pt';

export type EncounterId = 'agraios' | 'epoptes' | 'iatros' | 'koregos';

export interface QuickStat {
  value: string;
  label: string;
}

export interface KeyNoteItem {
  title: string;
  body: string;
  tag: string;
}

export interface FadingMemoryItem {
  source: EncounterId;
  memoryName: string;
  summary: string;
  whereItAppears: string;
  whenItTriggers: string;
  tips: string[];
}

export interface FadingMemoriesSection {
  title: string;
  description: string;
  recommendedOrder: EncounterId[];
  recommendedNote: string;
  memoriesBySource: FadingMemoryItem[];
}

export interface ParagraphBlock {
  type: 'paragraph';
  text: string;
}

export interface HeadingBlock {
  type: 'heading';
  level: 2 | 3 | 4;
  text: string;
}

export interface ListBlock {
  type: 'list';
  ordered?: boolean;
  items: string[];
}

export interface CalloutBlock {
  type: 'callout';
  variant: 'info' | 'warning' | 'bug' | 'tip' | 'example';
  title?: string;
  body?: string;
  items?: string[];
}

export interface ComparisonBlock {
  type: 'comparison';
  doTitle?: string;
  doItems: string[];
  dontTitle?: string;
  dontItems: string[];
}

export interface StepItem {
  label: string;
  title: string;
  detail: string;
}

export interface StepsBlock {
  type: 'steps';
  title?: string;
  steps: StepItem[];
}

export interface TableBlock {
  type: 'table';
  headers: string[];
  rows: string[][];
}

export interface ImageBlock {
  type: 'image';
  imgIndex: number;
  caption?: string;
}

export type ContentBlock =
  | ParagraphBlock
  | HeadingBlock
  | ListBlock
  | CalloutBlock
  | ComparisonBlock
  | StepsBlock
  | TableBlock
  | ImageBlock;

export interface BaneItem {
  name: string;
  effect: string;
}

export interface LoadoutItem {
  role: string;
  items: string;
}

export interface EncounterPhase {
  id: string;
  tabLabel: string;
  title: string;
  blocks: ContentBlock[];
}

export interface EncounterData {
  id: EncounterId;
  index: string;
  name: string;
  subtitle: string;
  bossType: string;
  recommendedSlot: string;
  memoryGranted: string;
  roleSplit: string;
  heroArt: string;
  summary: string;
  banes: BaneItem[];
  loadouts: LoadoutItem[];
  phases: EncounterPhase[];
}

export interface GuideContent {
  lang: LangCode;
  meta: {
    title: string;
    subtitle: string;
    author: string;
    graphicsBy: string;
    shoutouts: string[];
    quickStats: QuickStat[];
  };
  overview: {
    introParagraphs: string[];
    keyNotesTitle: string;
    keyNotes: KeyNoteItem[];
    fadingMemories: FadingMemoriesSection;
    blocks?: ContentBlock[];
  };
  encounters: EncounterData[];
}

export interface DocImageEntry {
  src: string;
  width: number;
  height: number;
  section?: string;
  alt?: string;
}

export type DocImageMap = Record<string, DocImageEntry>;

export interface UiStrings {
  brandShort: string;
  brandTag: string;
  nav: {
    overview: string;
    agraios: string;
    epoptes: string;
    iatros: string;
    koregos: string;
    search: string;
    searchShortcut: string;
  };
  hero: {
    eyebrow: string;
    writtenBy: string;
    graphicsBy: string;
    webBy: string;
    shoutouts: string;
    primaryCta: string;
    secondaryCta: string;
  };
  overview: {
    sectionLabel: string;
    rosterTitle: string;
    rosterSubtitle: string;
    jumpToEncounter: string;
    roleSplitLabel: string;
    memoryLabel: string;
    recommendedBadge: string;
    simulatorLabel: string;
    selectOrderLabel: string;
    slotPrefix: string;
    memoryActivePrefix: string;
    whereLabel: string;
    whenLabel: string;
    syncedNote: string;
  };
  encounter: {
    bossTypeLabel: string;
    orderLabel: string;
    memoryGivenLabel: string;
    roleSplitLabel: string;
    banesTitle: string;
    loadoutsTitle: string;
    phasesLabel: string;
    expandAll: string;
    collapseAll: string;
    noBanes: string;
    clickToEnlarge: string;
    diagramMissing: string;
    doLabel: string;
    dontLabel: string;
    previousPhase: string;
    nextPhase: string;
  };
  trackers: {
    agraiosTitle: string;
    agraiosSubtitle: string;
    agraiosCycleHint: string;
    agraiosReset: string;
    agraiosParityOk: string;
    agraiosParityWait: string;
    agraiosUnset: string;
    epoptesTitle: string;
    epoptesSubtitle: string;
    epoptesGridStandard: string;
    epoptesGridTilted: string;
    epoptesFlipFront: string;
    epoptesFlipBack: string;
    epoptesFlipFrontDesc: string;
    epoptesFlipBackDesc: string;
    epoptesChainTitle: string;
    epoptesChainPrev: string;
    epoptesChainNext: string;
    iatrosTitle: string;
    iatrosSubtitle: string;
    iatrosOrderLabel: string;
    iatrosDunkTitle: string;
    iatrosTowerTitle: string;
    iatrosBeatTitle: string;
    iatrosBeatPlay: string;
    iatrosBeatPause: string;
    koregosTitle: string;
    koregosSubtitle: string;
    koregosSyncedFrom: string;
    koregosChangeOrder: string;
  };
  search: {
    placeholder: string;
    noResults: string;
    hint: string;
    close: string;
    resultCount: string;
  };
  lightbox: {
    close: string;
    captionLabel: string;
  };
  footer: {
    tagline: string;
    creditsTitle: string;
    encountersTitle: string;
    languageTitle: string;
    backToTop: string;
    disclaimer: string;
  };
  languageNames: Record<LangCode, string>;
}
