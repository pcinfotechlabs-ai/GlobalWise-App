import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Maximize2,
  Smartphone,
} from "lucide-react";
import PhoneFrame from "./components/PhoneFrame";
import ScreenshotLightbox from "./components/ScreenshotLightbox";
import LegalModal from "./components/LegalModal";
import {
  ALL_LIGHTBOX_SLIDES,
  APP_LOGO_PATH,
  APP_SCREENS,
  FAQ_ITEMS,
  FEATURE_ITEMS,
  MARKET_RATES_SPOTLIGHT,
  PLAY_STORE_SCREENSHOTS,
  PLAY_STORE_URL,
  SUPPORT_EMAIL,
  UI_COPY,
  type GalleryCategory,
  type Language,
  type LegalDocKey,
  type PlayStoreScreenshot,
  type ScreenKey,
} from "./landingData";

function GooglePlayMark({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3.609 1.814L13.792 12 3.61 22.186c-.365-.365-.61-.92-.61-1.636V3.45c0-.716.245-1.271.61-1.636zm11.24 11.242l2.395-2.396-12.08-6.974 9.685 9.37zm2.396-3.116c.553.322.91.87.91 1.51 0 .64-.357 1.188-.91 1.51l-1.895 1.094-2.896-2.604 2.896-2.604 1.895 1.094zm-14.476 8.71l12.08-6.974-2.395-2.396-9.685 9.37z" />
    </svg>
  );
}

function BrandLogo({ size = "sm" }: { size?: "sm" | "lg" }) {
  const [imgError, setImgError] = useState(false);
  const dim = size === "lg" ? "w-14 h-14 rounded-2xl" : "w-8 h-8 rounded-lg";
  const textClass = size === "lg" ? "text-2xl" : "text-base";

  if (imgError) {
    return (
      <div
        className={`${dim} bg-[#0066FF] text-white flex items-center justify-center font-bold ${textClass} shrink-0`}
        aria-hidden="true"
      >
        G
      </div>
    );
  }

  return (
    <img
      src={APP_LOGO_PATH}
      alt="GlobalWise logo"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${dim} object-cover shrink-0 ring-1 ring-slate-900/5`}
    />
  );
}

function PosterCard({
  item,
  language,
  aspectClass,
  onOpen,
}: {
  item: PlayStoreScreenshot;
  language: Language;
  aspectClass: string;
  onOpen: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="flex flex-col gap-3">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Inspect ${item.title[language]} screenshot`}
        className={`group relative block w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 ${aspectClass} cursor-zoom-in transition-transform duration-200 hover:-translate-y-1`}
      >
        {failed ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-b from-[#EEF4FF] to-slate-100">
            <Smartphone className="w-9 h-9 text-[#0066FF]" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-700">
              {item.title[language]}
            </p>
          </div>
        ) : (
          <img
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        )}
      </button>
      <figcaption className="flex flex-col gap-1">
        <h3 className="font-[Outfit] text-base font-semibold text-slate-900 leading-snug">
          {item.title[language]}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          {item.caption[language]}
        </p>
      </figcaption>
    </figure>
  );
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  "all",
  "social_work",
  "rates_markets",
  "travel_visa",
];

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [heroScreenKey, setHeroScreenKey] = useState<ScreenKey>("post");
  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [copiedPlayLink, setCopiedPlayLink] = useState(false);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);
  const [spotlightFailed, setSpotlightFailed] = useState(false);

  const heroScreen =
    APP_SCREENS.find((screen) => screen.key === heroScreenKey) || APP_SCREENS[0];

  const openBySrc = (src: string) => {
    const idx = ALL_LIGHTBOX_SLIDES.findIndex((slide) => slide.src === src);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const filteredPosters = PLAY_STORE_SCREENSHOTS.filter(
    (item) => galleryCategory === "all" || item.category === galleryCategory
  );
  const twoThreePosters = filteredPosters.filter((item) => item.ratio === "2:3");
  const nineSixteenPosters = filteredPosters.filter(
    (item) => item.ratio === "9:16"
  );

  const handleCopyPlayLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PLAY_STORE_URL);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = PLAY_STORE_URL;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopiedPlayLink(true);
      window.setTimeout(() => setCopiedPlayLink(false), 2400);
    } catch {
      setCopiedPlayLink(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Top Bar Contract: exactly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 h-[68px] bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#overview"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <BrandLogo size="sm" />
            <span className="font-[Outfit] text-lg font-bold tracking-tight text-[#0066FF]">
              GlobalWise
            </span>
          </a>

          {/* Zone 2: 4 clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#overview"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.overview[language]}
            </a>
            <a
              href="#features"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.features[language]}
            </a>
            <a
              href="#screenshots"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.screenshots[language]}
            </a>
            <a
              href="#markets"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.markets[language]}
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <a
            id="header-play-store-btn"
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <GooglePlayMark className="w-3.5 h-3.5" />
            <span>{UI_COPY.nav.cta[language]}</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="overview"
          className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <p className="text-sm font-medium text-[#0066FF]">
                {UI_COPY.hero.kicker[language]}
              </p>

              <h1
                className="font-[Outfit] font-semibold tracking-[-0.025em] leading-[1.08] text-slate-900 max-w-xl"
                style={{ fontSize: "clamp(2.25rem, 4.3vw, 3.75rem)" }}
              >
                {UI_COPY.hero.headline[language]}
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-[54ch]">
                {UI_COPY.hero.subtitle[language]}
              </p>

              {/* Single Dominant Primary CTA + Quiet Anchor Link */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  id="hero-play-store-btn"
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 min-h-[48px] shadow-sm"
                >
                  <GooglePlayMark className="w-4 h-4" />
                  <span>{UI_COPY.hero.primaryCta[language]}</span>
                </a>

                <a
                  href="#screenshots"
                  className="inline-flex items-center gap-2 px-3 py-3 text-[15px] font-medium text-slate-700 hover:text-[#0066FF] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <span>{UI_COPY.hero.secondaryCta[language]}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              {/* Quiet Metadata & Language Toggle */}
              <div className="w-full pt-6 mt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[13px] text-slate-500">
                  {UI_COPY.hero.subNote[language]}
                </p>

                <div
                  role="group"
                  aria-label="Language switch"
                  className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => setLanguage("en")}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      language === "en"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage("hi")}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      language === "hi"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    हिंदी
                  </button>
                </div>
              </div>
            </div>

            {/* Right Interactive App Preview Column */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[380px] rounded-3xl bg-[#F6F8FC] border border-slate-200/80 p-6 sm:p-7 flex flex-col items-center gap-5">
                {/* Interactive Screen Switcher */}
                <div
                  role="tablist"
                  aria-label="Preview GlobalWise screens"
                  className="w-full grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-200/70"
                >
                  {APP_SCREENS.map((screen) => {
                    const isActive = screen.key === heroScreen.key;
                    return (
                      <button
                        key={screen.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setHeroScreenKey(screen.key)}
                        className={`px-2 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer min-h-[36px] ${
                          isActive
                            ? "bg-white text-[#0066FF] shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {screen.tabLabel[language]}
                      </button>
                    );
                  })}
                </div>

                {/* Live Screenshot Inside Device Frame */}
                <div className="w-full max-w-[260px]">
                  <PhoneFrame
                    src={heroScreen.src}
                    alt={heroScreen.alt}
                    title={heroScreen.tabLabel[language]}
                    onClick={() => openBySrc(heroScreen.src)}
                  />
                </div>

                <p className="text-xs text-slate-500 text-center">
                  {UI_COPY.hero.screenHint[language]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities — Asymmetric Editorial Bento Grid */}
        <section
          id="features"
          className="bg-[#F6F8FC] border-y border-slate-200/80 py-16 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12 sm:mb-14">
              <p className="text-sm font-medium text-[#0066FF] mb-3">
                {UI_COPY.features.kicker[language]}
              </p>
              <h2 className="font-[Outfit] text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.15]">
                {UI_COPY.features.title[language]}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 max-w-[60ch]">
                {UI_COPY.features.description[language]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {FEATURE_ITEMS.map((item) => (
                <article
                  key={item.index}
                  className={`${
                    item.wide ? "md:col-span-7" : "md:col-span-5"
                  } rounded-2xl bg-white border border-slate-200/90 p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:border-[#0066FF]/35`}
                >
                  <div className="flex flex-col gap-3">
                    <span className="text-sm font-semibold text-[#0066FF] tabular-nums">
                      {item.index}.
                    </span>
                    <h3 className="font-[Outfit] text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                      {item.title[language]}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-slate-600 max-w-[56ch]">
                      {item.description[language]}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[13px] text-slate-500">
                      {item.meta[language]}
                    </p>
                    <button
                      type="button"
                      onClick={() => openBySrc(item.targetSrc)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066FF] hover:text-[#0052CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{UI_COPY.features.viewScreen[language]}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Official Google Play Screenshots Gallery */}
        <section id="screenshots" className="py-16 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col gap-12">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#0066FF] mb-3">
                  {UI_COPY.playstoreGallery.kicker[language]}
                </p>
                <h2 className="font-[Outfit] text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.15]">
                  {UI_COPY.playstoreGallery.title[language]}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 max-w-[58ch]">
                  {UI_COPY.playstoreGallery.description[language]}
                </p>
              </div>

              {/* Functional Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter Play Store screenshots"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 self-start lg:self-auto"
              >
                {GALLERY_CATEGORIES.map((category) => {
                  const isActive = galleryCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setGalleryCategory(category)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                        isActive
                          ? "bg-white text-[#0066FF] shadow-xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {UI_COPY.playstoreGallery.tabs[category][language]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2:3 Official Play Store Showcase Posters */}
            {twoThreePosters.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
                {twoThreePosters.map((item) => (
                  <div key={item.id}>
                    <PosterCard
                      item={item}
                      language={language}
                      aspectClass="aspect-[2/3]"
                      onOpen={() => openBySrc(item.src)}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* 9:16 Feature Play Store Screenshots */}
            {nineSixteenPosters.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-4xl">
                {nineSixteenPosters.map((item) => (
                  <div key={item.id}>
                    <PosterCard
                      item={item}
                      language={language}
                      aspectClass="aspect-[9/16]"
                      onOpen={() => openBySrc(item.src)}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Direct Live Android Screens */}
            <div className="pt-12 border-t border-slate-200/80 flex flex-col gap-10">
              <h3 className="font-[Outfit] text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                {UI_COPY.playstoreGallery.liveScreensHeading[language]}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-start">
                {APP_SCREENS.map((screen) => (
                  <figure
                    key={screen.key}
                    className="flex flex-col items-center md:items-start gap-5"
                  >
                    <div className="w-full max-w-[270px] mx-auto md:mx-0">
                      <PhoneFrame
                        src={screen.src}
                        alt={screen.alt}
                        title={screen.tabLabel[language]}
                        onClick={() => openBySrc(screen.src)}
                      />
                    </div>
                    <figcaption className="flex flex-col gap-2 text-center md:text-left max-w-[300px] mx-auto md:mx-0">
                      <h4 className="font-[Outfit] text-lg font-semibold text-slate-900">
                        {screen.tabLabel[language]}
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {screen.caption[language]}
                      </p>
                      <p className="text-xs text-slate-500 pt-1">
                        {screen.detailLine[language]}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Live Market Tracker Spotlight (Gold, Silver & Fuel Screenshot) */}
        <section
          id="markets"
          className="bg-[#F6F8FC] border-y border-slate-200/80 py-16 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <button
                type="button"
                onClick={() => openBySrc(MARKET_RATES_SPOTLIGHT.src)}
                aria-label={`Inspect ${MARKET_RATES_SPOTLIGHT.title[language]}`}
                className="group relative w-full max-w-[310px] rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-xl shadow-slate-900/10 cursor-zoom-in transition-transform duration-200 hover:-translate-y-1"
              >
                {spotlightFailed ? (
                  <div className="aspect-[588/1200] flex flex-col items-center justify-center gap-3 p-6 text-white">
                    <Smartphone className="w-10 h-10 text-blue-300" aria-hidden="true" />
                    <p className="text-sm font-medium text-center">
                      {MARKET_RATES_SPOTLIGHT.title[language]}
                    </p>
                  </div>
                ) : (
                  <img
                    src={MARKET_RATES_SPOTLIGHT.src}
                    alt={MARKET_RATES_SPOTLIGHT.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setSpotlightFailed(true)}
                    className="w-full h-auto block object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                )}
              </button>
            </div>

            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <p className="text-sm font-medium text-[#0066FF]">
                {UI_COPY.spotlight.kicker[language]}
              </p>
              <h2 className="font-[Outfit] text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.15] max-w-xl">
                {UI_COPY.spotlight.title[language]}
              </h2>
              <p className="text-base leading-relaxed text-slate-600 max-w-[54ch]">
                {UI_COPY.spotlight.description[language]}
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700 pt-1">
                {UI_COPY.spotlight.bullets[language].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check
                      className="w-4 h-4 text-[#0066FF] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <GooglePlayMark className="w-4 h-4" />
                  <span>{UI_COPY.spotlight.downloadBtn[language]}</span>
                </a>
                <button
                  type="button"
                  onClick={() => openBySrc(MARKET_RATES_SPOTLIGHT.src)}
                  className="inline-flex items-center gap-2 px-3 py-3 text-[15px] font-medium text-slate-700 hover:text-[#0066FF] transition-colors whitespace-nowrap shrink-0 min-h-[48px] cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.spotlight.inspectBtn[language]}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Official Google Play Download Band */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="rounded-3xl bg-[#0066FF] text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-xl flex flex-col gap-3">
                <p className="text-sm font-medium text-blue-100">
                  {UI_COPY.downloadBand.kicker[language]}
                </p>
                <h2 className="font-[Outfit] text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.15]">
                  {UI_COPY.downloadBand.title[language]}
                </h2>
                <p className="text-[15px] sm:text-base leading-relaxed text-blue-50/95">
                  {UI_COPY.downloadBand.description[language]}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  id="band-play-store-btn"
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-blue-50 text-[#0052CC] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <GooglePlayMark className="w-4 h-4" />
                  <span>{UI_COPY.downloadBand.primaryBtn[language]}</span>
                </a>

                <button
                  type="button"
                  id="copy-play-link-btn"
                  onClick={handleCopyPlayLink}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/35 hover:bg-white/10 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[48px] cursor-pointer"
                >
                  {copiedPlayLink ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>{UI_COPY.downloadBand.copiedBtn[language]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{UI_COPY.downloadBand.copyBtn[language]}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 sm:py-24 bg-[#F6F8FC] border-y border-slate-200/80">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#0066FF] mb-3">
                {UI_COPY.faq.kicker[language]}
              </p>
              <h2 className="font-[Outfit] text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-tight">
                {UI_COPY.faq.title[language]}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="font-[Outfit] text-base sm:text-lg font-medium text-slate-900 group-hover:text-[#0066FF] transition-colors">
                        {item.question[language]}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0066FF]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-6 text-[15px] leading-relaxed text-slate-600 max-w-[62ch]">
                        {item.answer[language]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final Download Section */}
        <section className="py-20 sm:py-28 bg-white">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center gap-6">
            <BrandLogo size="lg" />
            <h2 className="font-[Outfit] text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.15]">
              {UI_COPY.finalCta.title[language]}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 max-w-[50ch]">
              {UI_COPY.finalCta.subtitle[language]}
            </p>
            <a
              id="footer-cta-play-store-btn"
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 min-h-[52px] shadow-sm"
            >
              <GooglePlayMark className="w-4 h-4" />
              <span>{UI_COPY.finalCta.cta[language]}</span>
            </a>
          </div>
        </section>
      </main>

      {/* Quiet Official Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-3">
              <BrandLogo size="sm" />
              <div>
                <p className="font-[Outfit] text-base font-bold text-slate-900 leading-none">
                  GlobalWise
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {UI_COPY.footer.note[language]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0066FF] transition-colors whitespace-nowrap shrink-0"
              >
                {UI_COPY.footer.playStore[language]}
              </a>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="hover:text-[#0066FF] transition-colors whitespace-nowrap shrink-0"
              >
                {UI_COPY.footer.email[language]}
              </a>
              <button
                type="button"
                onClick={() => setActiveLegalDoc("privacy")}
                className="hover:text-[#0066FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {UI_COPY.footer.privacy[language]}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalDoc("terms")}
                className="hover:text-[#0066FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {UI_COPY.footer.terms[language]}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalDoc("support")}
                className="hover:text-[#0066FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {UI_COPY.footer.support[language]}
              </button>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} {UI_COPY.footer.copyright[language]}</p>
            <p>Android · Google Play</p>
          </div>
        </div>
      </footer>

      {/* Full-Screen Screenshot Lightbox Viewer */}
      <ScreenshotLightbox
        slides={ALL_LIGHTBOX_SLIDES}
        activeIndex={lightboxIndex}
        language={language}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      {/* Privacy, Terms & Support Modal */}
      <LegalModal
        docKey={activeLegalDoc}
        language={language}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  );
}
