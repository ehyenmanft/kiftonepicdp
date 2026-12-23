import type { DocImageMap, GuideContent, LangCode, UiStrings } from '../types';
import { DEFAULT_UI, LANG_LIST } from './defaultUi';

export { LANG_LIST };

const STORAGE_KEY = 'epicdp_lang';

// Supports both legacy flat-nested src/data/ui/*.json keys and full UiStrings keys.
interface RawUiJson {
  siteTitle?: string;
  brandShort?: string;
  brandTag?: string;
  loadingTitle?: string;
  loadingBody?: string;
  nav?: Partial<UiStrings['nav']>;
  search?: Partial<UiStrings['search']> & { resultsCount?: string; clear?: string };
  hero?: Partial<UiStrings['hero']> & {
    readGuide?: string;
    jumpToEncounters?: string;
    authorLabel?: string;
    graphicsLabel?: string;
    shoutoutsLabel?: string;
  };
  overview?: Partial<UiStrings['overview']>;
  controls?: Partial<{
    language: string;
    expandAll: string;
    collapseAll: string;
    backToTop: string;
    viewImage: string;
    closeModal: string;
    previousPhase: string;
    nextPhase: string;
    jumpToBoss: string;
  }>;
  encounter?: Partial<UiStrings['encounter']> & {
    recommendedSlotLabel?: string;
    memoryGrantedLabel?: string;
  };
  simulator?: Partial<{
    title: string;
    subtitle: string;
    activeMemory: string;
    orbLocation: string;
    whenActive: string;
    difficultyEasy: string;
  }>;
  trackers?: Partial<UiStrings['trackers']>;
  lightbox?: Partial<UiStrings['lightbox']>;
  footer?: Partial<UiStrings['footer']> & { scrollTop?: string };
  languageNames?: Partial<UiStrings['languageNames']>;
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
    brandShort: raw.brandShort ?? base.brandShort,
    brandTag: raw.brandTag ?? base.brandTag,
    loadingTitle: raw.loadingTitle ?? base.loadingTitle,
    loadingBody: raw.loadingBody ?? base.loadingBody,
    nav: {
      ...base.nav,
      ...(raw.nav ?? {}),
    },
    hero: {
      ...base.hero,
      ...(raw.hero ?? {}),
      writtenBy: raw.hero?.writtenBy ?? raw.hero?.authorLabel ?? base.hero.writtenBy,
      graphicsBy: raw.hero?.graphicsBy ?? raw.hero?.graphicsLabel ?? base.hero.graphicsBy,
      shoutouts: raw.hero?.shoutouts ?? raw.hero?.shoutoutsLabel ?? base.hero.shoutouts,
      primaryCta: raw.hero?.primaryCta ?? raw.hero?.readGuide ?? base.hero.primaryCta,
      secondaryCta: raw.hero?.secondaryCta ?? raw.hero?.jumpToEncounters ?? base.hero.secondaryCta,
    },
    overview: {
      ...base.overview,
      ...(raw.overview ?? {}),
      jumpToEncounter: raw.overview?.jumpToEncounter ?? raw.controls?.jumpToBoss ?? base.overview.jumpToEncounter,
      roleSplitLabel: raw.overview?.roleSplitLabel ?? raw.encounter?.roleSplitLabel ?? base.overview.roleSplitLabel,
      memoryLabel: raw.overview?.memoryLabel ?? raw.encounter?.memoryGrantedLabel ?? base.overview.memoryLabel,
      recommendedBadge: raw.overview?.recommendedBadge ?? raw.simulator?.difficultyEasy ?? base.overview.recommendedBadge,
      selectOrderLabel: raw.overview?.selectOrderLabel ?? raw.simulator?.title ?? base.overview.selectOrderLabel,
      memoryActivePrefix: raw.overview?.memoryActivePrefix ?? raw.simulator?.activeMemory ?? base.overview.memoryActivePrefix,
      whereLabel: raw.overview?.whereLabel ?? raw.simulator?.orbLocation ?? base.overview.whereLabel,
      whenLabel: raw.overview?.whenLabel ?? raw.simulator?.whenActive ?? base.overview.whenLabel,
    },
    encounter: {
      ...base.encounter,
      ...(raw.encounter ?? {}),
      orderLabel: raw.encounter?.orderLabel ?? raw.encounter?.recommendedSlotLabel ?? base.encounter.orderLabel,
      memoryGivenLabel: raw.encounter?.memoryGivenLabel ?? raw.encounter?.memoryGrantedLabel ?? base.encounter.memoryGivenLabel,
      expandAll: raw.encounter?.expandAll ?? raw.controls?.expandAll ?? base.encounter.expandAll,
      collapseAll: raw.encounter?.collapseAll ?? raw.controls?.collapseAll ?? base.encounter.collapseAll,
      clickToEnlarge: raw.encounter?.clickToEnlarge ?? raw.controls?.viewImage ?? base.encounter.clickToEnlarge,
      previousPhase: raw.encounter?.previousPhase ?? raw.controls?.previousPhase ?? base.encounter.previousPhase,
      nextPhase: raw.encounter?.nextPhase ?? raw.controls?.nextPhase ?? base.encounter.nextPhase,
    },
    trackers: {
      ...base.trackers,
      ...(raw.trackers ?? {}),
      agraiosSides:
        raw.trackers?.agraiosSides && raw.trackers.agraiosSides.length === 5
          ? raw.trackers.agraiosSides
          : base.trackers.agraiosSides,
      epoptesChainSteps:
        raw.trackers?.epoptesChainSteps && raw.trackers.epoptesChainSteps.length > 0
          ? raw.trackers.epoptesChainSteps
          : base.trackers.epoptesChainSteps,
      koregosSteps:
        raw.trackers?.koregosSteps && raw.trackers.koregosSteps.length > 0
          ? raw.trackers.koregosSteps
          : base.trackers.koregosSteps,
    },
    search: {
      ...base.search,
      ...(raw.search ?? {}),
      close: raw.search?.close ?? raw.controls?.closeModal ?? base.search.close,
    },
    lightbox: {
      ...base.lightbox,
      ...(raw.lightbox ?? {}),
      close: raw.lightbox?.close ?? raw.controls?.closeModal ?? base.lightbox.close,
    },
    footer: {
      ...base.footer,
      ...(raw.footer ?? {}),
      languageTitle: raw.footer?.languageTitle ?? raw.controls?.language ?? base.footer.languageTitle,
      backToTop: raw.footer?.backToTop ?? raw.footer?.scrollTop ?? raw.controls?.backToTop ?? base.footer.backToTop,
      disclaimer: raw.footer?.disclaimer ?? base.footer.disclaimer,
    },
    languageNames: {
      ...base.languageNames,
      ...(raw.languageNames ?? {}),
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
