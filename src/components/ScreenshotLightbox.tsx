import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Language, LightboxSlide } from "../landingData";

interface ScreenshotLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  language: Language;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function ScreenshotLightbox({
  slides,
  activeIndex,
  language,
  onClose,
  onNavigate,
}: ScreenshotLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + slides.length) % slides.length);
      }
      if (event.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % slides.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, onClose, onNavigate, slides.length]);

  if (activeIndex === null) return null;
  const current = slides[activeIndex];
  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.label[language]}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col items-center gap-4 max-w-4xl w-full"
      >
        <div className="flex items-center justify-between w-full max-w-lg text-white">
          <div className="min-w-0 pr-4">
            <p className="text-sm font-semibold truncate">{current.label[language]}</p>
            <p className="text-xs text-slate-300 tabular-nums">
              {activeIndex + 1} / {slides.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="w-10 h-10 shrink-0 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative flex items-center justify-center w-full gap-3 sm:gap-6">
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + slides.length) % slides.length)}
            aria-label="Previous screenshot"
            className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-h-[74vh] flex items-center justify-center rounded-2xl overflow-hidden bg-slate-900 shadow-2xl ring-1 ring-white/15">
            <img
              src={current.src}
              alt={current.alt}
              referrerPolicy="no-referrer"
              className="max-h-[74vh] w-auto max-w-[72vw] object-contain"
            />
          </div>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % slides.length)}
            aria-label="Next screenshot"
            className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-200 text-center max-w-md">
          {current.title[language]}
        </p>
      </div>
    </div>
  );
}
