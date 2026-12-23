import type { DocImageMap, GuideContent, LangCode, UiStrings } from '../types';
import { DEFAULT_UI, LANG_LIST } from './defaultUi';

export { LANG_LIST };

const STORAGE_KEY = 'epicdp_lang';

// Shape produced by content-en & i18n-{es,de,fr,pt} in src/data/ui/*.json
interface RawUiJson {
  siteTitle?: string;
  nav?: Partial<{
    overview: string;
    agraios: string;
    epoptes: string;
    iatros: string;
    koregos: string;
    tools: string;
    memories: string;
    faq: string;
    tracker: string;
    simulator: string;
  }>;
  search?: Partial<{
    placeholder: string;
    noResults: string;
    clear: string;
    resultsCount: string;
  }>;
  hero?: Partial<{
    readGuide: string;
    jumpToEncounters: string;
    authorLabel: string;
    graphicsLabel: string;
    webByLabel: string;
    shoutoutsLabel: string;
    recommendedOrderLabel: string;
  }>;
  controls?: Partial<{
    language: string;
    expandAll: string;
    collapseAll: string;
    openMenu: string;
    closeMenu: string;
    backToTop: string;
    viewImage: string;
    closeModal: string;
    showImages: string;
    hideImages: string;
    previousPhase: string;
    nextPhase: string;
    jumpToBoss: string;
  }>;
  encounter?: Partial<{
    overviewTab: string;
    banesTitle: string;
    loadoutsTitle: string;
    bossTypeLabel: string;
    recommendedSlotLabel: string;
    memoryGrantedLabel: string;
    roleSplitLabel: string;
    doLabel: string;
    dontLabel: string;
    phaseProgress: string;
    completedLabel: string;
    markComplete: string;
  }>;
  simulator?: Partial<{
    title: string;
    subtitle: string;
    resetRecommended: string;
    slot1: string;
    slot2: string;
    slot3: string;
    slot4: string;
    activeMemory: string;
    orbLocation: string;
    whenActive: string;
    koregosOrder: string;
    koregosStartingNote: string;
    difficultyEasy: string;
    difficultyStandard: string;
    difficultyHard: string;
    swapHint: string;
  }>;
  footer?: Partial<{
    disclaimer: string;
    sourceLabel: string;
    authorLabel: string;
    graphicsLabel: string;
    shoutoutsLabel: string;
    scrollTop: string;
  }>;
}

const contentModules = import.meta.glob<{ default: GuideContent }>(
  '../data/content/*.json',
  { eager: false }
);
const contentEagerEn = import.meta.glob<{ default: GuideContent }>(
  '../data/content/en.json',
  { eager: true }
);

const uiModules = import.meta.glob<{ default: RawUiJson }>(
  '../data/ui/*.json',
  { eager: false }
);
const uiEagerEn = import.meta.glob<{ default: RawUiJson }>(
  '../data/ui/en.json',
  { eager: true }
);

const docImagesGlob = import.meta.glob<{ default: DocImageMap }>(
  '../data/docImages.json',
  { eager: true }
);

export const DOC_IMAGES: DocImageMap =
  Object.values(docImagesGlob)[0]?.default ?? {};

function mapRawUiToUiStrings(base: UiStrings, raw?: RawUiJson): UiStrings {
  if (!raw) return base;
  return {
    ...base,
    brandShort: raw.siteTitle ? base.brandShort : base.brandShort,
    nav: {
      ...base.nav,
      overview: raw.nav?.overview ?? base.nav.overview,
      agraios: raw.nav?.agraios ?? base.nav.agraios,
      epoptes: raw.nav?.epoptes ?? base.nav.epoptes,
      iatros: raw.nav?.iatros ?? base.nav.iatros,
      koregos: raw.nav?.koregos ?? base.nav.koregos,
    },
    hero: {
      ...base.hero,
      writtenBy: raw.hero?.authorLabel ?? base.hero.writtenBy,
      graphicsBy: raw.hero?.graphicsLabel ?? base.hero.graphicsBy,
      webBy: raw.hero?.webByLabel ?? base.hero.webBy,
      shoutouts: raw.hero?.shoutoutsLabel ?? base.hero.shoutouts,
      primaryCta: raw.hero?.readGuide ?? base.hero.primaryCta,
      secondaryCta: raw.hero?.jumpToEncounters ?? base.hero.secondaryCta,
    },
    overview: {
      ...base.overview,
      jumpToEncounter: raw.controls?.jumpToBoss ?? base.overview.jumpToEncounter,
      roleSplitLabel: raw.encounter?.roleSplitLabel ?? base.overview.roleSplitLabel,
      memoryLabel: raw.encounter?.memoryGrantedLabel ?? base.overview.memoryLabel,
      recommendedBadge: raw.simulator?.difficultyEasy ?? base.overview.recommendedBadge,
      simulatorLabel: raw.nav?.simulator ?? base.overview.simulatorLabel,
      selectOrderLabel: raw.simulator?.title ?? base.overview.selectOrderLabel,
      memoryActivePrefix: raw.simulator?.activeMemory ?? base.overview.memoryActivePrefix,
      whereLabel: raw.simulator?.orbLocation ?? base.overview.whereLabel,
      whenLabel: raw.simulator?.whenActive ?? base.overview.whenLabel,
    },
    encounter: {
      ...base.encounter,
      bossTypeLabel: raw.encounter?.bossTypeLabel ?? base.encounter.bossTypeLabel,
      orderLabel: raw.encounter?.recommendedSlotLabel ?? base.encounter.orderLabel,
      memoryGivenLabel: raw.encounter?.memoryGrantedLabel ?? base.encounter.memoryGivenLabel,
      roleSplitLabel: raw.encounter?.roleSplitLabel ?? base.encounter.roleSplitLabel,
      banesTitle: raw.encounter?.banesTitle ?? base.encounter.banesTitle,
      loadoutsTitle: raw.encounter?.loadoutsTitle ?? base.encounter.loadoutsTitle,
      expandAll: raw.controls?.expandAll ?? base.encounter.expandAll,
      collapseAll: raw.controls?.collapseAll ?? base.encounter.collapseAll,
      clickToEnlarge: raw.controls?.viewImage ?? base.encounter.clickToEnlarge,
      doLabel: raw.encounter?.doLabel ?? base.encounter.doLabel,
      dontLabel: raw.encounter?.dontLabel ?? base.encounter.dontLabel,
      previousPhase: raw.controls?.previousPhase ?? base.encounter.previousPhase,
      nextPhase: raw.controls?.nextPhase ?? base.encounter.nextPhase,
    },
    search: {
      ...base.search,
      placeholder: raw.search?.placeholder ?? base.search.placeholder,
      noResults: raw.search?.noResults ?? base.search.noResults,
      close: raw.controls?.closeModal ?? base.search.close,
    },
    lightbox: {
      ...base.lightbox,
      close: raw.controls?.closeModal ?? base.lightbox.close,
    },
    footer: {
      ...base.footer,
      languageTitle: raw.controls?.language ?? base.footer.languageTitle,
      backToTop: raw.footer?.scrollTop ?? raw.controls?.backToTop ?? base.footer.backToTop,
      disclaimer: raw.footer?.disclaimer ?? base.footer.disclaimer,
    },
  };
}

export function getInitialLang(): LangCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as LangCode | null;
    if (saved && LANG_LIST.some((l) => l.code === saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function persistLang(lang: LangCode): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

export function getFallbackEnContent(): GuideContent | null {
  const mod = Object.values(contentEagerEn)[0];
  return mod?.default ?? null;
}

export function getFallbackEnUi(): UiStrings {
  const mod = Object.values(uiEagerEn)[0];
  return mapRawUiToUiStrings(DEFAULT_UI, mod?.default);
}

export function getAvailableLocales(): LangCode[] {
  const found = new Set<LangCode>(['en']);
  for (const path of Object.keys(contentModules)) {
    const match = path.match(/\/([a-z]{2})\.json$/);
    if (match && LANG_LIST.some((l) => l.code === match[1])) {
      found.add(match[1] as LangCode);
    }
  }
  return Array.from(found);
}

export async function loadLocaleBundle(lang: LangCode): Promise<{
  content: GuideContent | null;
  ui: UiStrings;
  isFallback: boolean;
}> {
  const enUi = getFallbackEnUi();
  const enContent = getFallbackEnContent();

  if (lang === 'en') {
    return { content: enContent, ui: enUi, isFallback: false };
  }

  const contentPath = `../data/content/${lang}.json`;
  const uiPath = `../data/ui/${lang}.json`;

  let content: GuideContent | null = null;
  let uiOverride: RawUiJson | undefined;
  let isFallback = false;

  try {
    if (contentModules[contentPath]) {
      const mod = await contentModules[contentPath]();
      content = mod.default;
    } else {
      content = enContent;
      isFallback = true;
    }
  } catch {
    content = enContent;
    isFallback = true;
  }

  try {
    if (uiModules[uiPath]) {
      const mod = await uiModules[uiPath]();
      uiOverride = mod.default;
    }
  } catch {
    // keep EN UI defaults
  }

  return {
    content: content ?? enContent,
    ui: mapRawUiToUiStrings(enUi, uiOverride),
    isFallback,
  };
}
