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

export interface EpoptesChainStep {
  caller: string;
  sees: string;
  calls: string;
  note: string;
}

export interface KoregosTrackerStep {
  id: string;
  label: string;
  title: string;
  desc: string;
}

export interface UiStrings {
  brandShort: string;
  brandTag: string;
  loadingTitle: string;
  loadingBody: string;
  nav: {
    overview: string;
    agraios: string;
    epoptes: string;
    iatros: string;
    koregos: string;
    search: string;
    searchShortcut: string;
    ariaNav: string;
    ariaLanguage: string;
    ariaToggleMenu: string;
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
    jumpArrow: string;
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
    cleanBaseMechanics: string;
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
    encounterPrefix: string;
    doLabel: string;
    dontLabel: string;
    previousPhase: string;
    nextPhase: string;
  };
  trackers: {
    agraiosBadge: string;
    agraiosTitle: string;
    agraiosSubtitle: string;
    agraiosCycleHint: string;
    agraiosReset: string;
    agraiosParityOk: string;
    agraiosParityWait: string;
    agraiosParityOver: string;
    agraiosParitySoloTip: string;
    agraiosUnset: string;
    agraiosRedLabel: string;
    agraiosBlueLabel: string;
    agraiosWhiteLabel: string;
    agraiosPairTag: string;
    agraiosSoloTag: string;
    agraiosTooManyTag: string;
    agraiosBossLabel: string;
    agraiosMidLabel: string;
    agraiosCoilPrefix: string;
    agraiosSides: string[];
    agraiosCalloutCode: string;
    agraiosTriadAlt: string;
    epoptesBadge: string;
    epoptesTitle: string;
    epoptesSubtitle: string;
    epoptesGridHeader: string;
    epoptesGridStandard: string;
    epoptesGridTilted: string;
    epoptesGridStandardNote: string;
    epoptesGridTiltedNote: string;
    epoptesFlipHeader: string;
    epoptesFlipFront: string;
    epoptesFlipBack: string;
    epoptesFlipFrontTitle: string;
    epoptesFlipBackTitle: string;
    epoptesFlipFrontDesc: string;
    epoptesFlipBackDesc: string;
    epoptesChainTitle: string;
    epoptesChainPrev: string;
    epoptesChainNext: string;
    epoptesChainLooksAt: string;
    epoptesChainSteps: EpoptesChainStep[];
    iatrosBadge: string;
    iatrosTitle: string;
    iatrosSubtitle: string;
    iatrosOrderLabel: string;
    iatrosDunkTitle: string;
    iatrosDunkNote: string;
    iatrosTowerTitle: string;
    iatrosTierBottom: string;
    iatrosTierMiddle: string;
    iatrosTierTop: string;
    iatrosLegendBottom: string;
    iatrosLegendMiddle: string;
    iatrosLegendTop: string;
    iatrosBeatTitle: string;
    iatrosBeatPlay: string;
    iatrosBeatPause: string;
    iatrosBeatHit: string;
    iatrosBeatNote: string;
    iatrosTriadAlt: string;
    koregosBadge: string;
    koregosTitle: string;
    koregosSubtitle: string;
    koregosSyncedFrom: string;
    koregosChangeOrder: string;
    koregosEscapeAlt: string;
    koregosSteps: KoregosTrackerStep[];
  };
  search: {
    placeholder: string;
    noResults: string;
    hint: string;
    close: string;
    resultCount: string;
    memoryBadge: string;
    baneBadge: string;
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
