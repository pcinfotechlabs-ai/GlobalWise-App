import { useEffect } from "react";
import { X, ExternalLink, Mail } from "lucide-react";
import {
  LEGAL_DOCS,
  PLAY_STORE_URL,
  SUPPORT_EMAIL,
  type LegalDocKey,
  type Language,
} from "../landingData";

interface LegalModalProps {
  docKey: LegalDocKey | null;
  language: Language;
  onClose: () => void;
}

export default function LegalModal({ docKey, language, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docKey) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [docKey, onClose]);

  if (!docKey) return null;
  const doc = LEGAL_DOCS[docKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 flex flex-col gap-5"
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="legal-modal-title"
            className="text-xl font-semibold text-slate-900 tracking-tight"
          >
            {doc.title[language]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 shrink-0 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3.5 text-[15px] leading-relaxed text-slate-600">
          {doc.paragraphs[language].map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            Google Play
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            {SUPPORT_EMAIL}
          </a>
        </div>
      </div>
    </div>
  );
}
