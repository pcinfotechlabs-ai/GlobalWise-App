import { useState } from "react";
import { Smartphone } from "lucide-react";

interface PhoneFrameProps {
  src: string;
  alt: string;
  title: string;
  onClick?: () => void;
  className?: string;
}

export default function PhoneFrame({
  src,
  alt,
  title,
  onClick,
  className = "",
}: PhoneFrameProps) {
  const [failed, setFailed] = useState(false);

  const frameContent = (
    <div className="relative rounded-[2.2rem] bg-slate-950 p-2 shadow-xl shadow-slate-900/12 ring-1 ring-slate-900/10">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-100 aspect-[9/19]">
        {failed ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#EEF4FF] to-slate-100 p-6 text-center">
            <Smartphone className="w-10 h-10 text-[#0066FF]" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-700">{title}</p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-top select-none"
          />
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Inspect ${title} screenshot`}
        className={`block w-full text-left rounded-[2.2rem] transition-transform duration-200 hover:-translate-y-1 cursor-zoom-in ${className}`}
      >
        {frameContent}
      </button>
    );
  }

  return <div className={className}>{frameContent}</div>;
}
