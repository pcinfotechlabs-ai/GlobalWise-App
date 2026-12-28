import { X } from "lucide-react";
import { Translation, ThemePalette } from "../types";

interface AdminPanelModalProps {
  t: Translation;
  palette: ThemePalette;
  onClose: () => void;
  adsEnabled: boolean;
  setAdsEnabled: (e: boolean) => void;
  activeAdProvider: string;
  setActiveAdProvider: (p: string) => void;
  customAdTextVal: string;
  setCustomAdTextVal: (t: string) => void;
  customAdUrl: string;
  setCustomAdUrl: (u: string) => void;
  rateMultiplier: number;
  setRateMultiplier: (m: number) => void;
}

export default function AdminPanelModal({ 
  t, palette, onClose, adsEnabled, setAdsEnabled, activeAdProvider, setActiveAdProvider,
  customAdTextVal, setCustomAdTextVal, customAdUrl, setCustomAdUrl, rateMultiplier, setRateMultiplier 
}: AdminPanelModalProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg p-6 rounded-3xl bg-white border border-slate-200 flex flex-col gap-5 max-h-[90vh] overflow-y-auto shadow-2xl text-slate-900">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm p-0.5 shrink-0">
              <img 
                src="/logo.png" 
                alt="Global Wise" 
                className="w-full h-full object-contain" 
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
              {t.welcomeAdmin}
            </h3>
          </div>
          <button 
            id="admin-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-slate-850 hover:bg-slate-50 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mock rates modifier slider */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-3">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t.mockModifier}</label>
          <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
            <span>{t.applyMultiplier}</span>
            <span className="text-blue-600 font-bold">Current: x{rateMultiplier}</span>
          </div>
          <input 
            id="rate-multiplier-slider"
            type="range"
            min="0.5"
            max="1.5"
            step="0.01"
            value={rateMultiplier}
            onChange={(e) => setRateMultiplier(parseFloat(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer bg-slate-200 rounded-lg h-2"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-bold">
            <span>0.5x (-50%)</span>
            <span>Normal (1.0x)</span>
            <span>1.5x (+50%)</span>
          </div>
        </div>

        {/* Sponsor Ad Configuration */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t.sponsorAds}</span>
            <button 
              id="admin-toggle-ads-btn"
              onClick={() => setAdsEnabled(!adsEnabled)}
              className={`px-3 py-1 text-[10px] font-bold rounded-lg cursor-pointer transition ${adsEnabled ? 'bg-green-600 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}
            >
              {adsEnabled ? "Enabled" : "Disabled"}
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] text-slate-500 uppercase font-bold">{t.activeAd}</label>
            <input 
              id="admin-ad-provider-input"
              type="text"
              value={activeAdProvider}
              onChange={(e) => setActiveAdProvider(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:border-blue-500 transition-colors shadow-sm"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] text-slate-500 uppercase font-bold">{t.customAdText}</label>
            <textarea 
              id="admin-ad-text-input"
              value={customAdTextVal}
              onChange={(e) => setCustomAdTextVal(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 h-20 focus:outline-none focus:border-blue-500 transition-colors shadow-sm"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] text-slate-500 uppercase font-bold">Redirect URL</label>
            <input 
              id="admin-ad-url-input"
              type="text"
              value={customAdUrl}
              onChange={(e) => setCustomAdUrl(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:border-blue-500 transition-colors shadow-sm"
            />
          </div>
        </div>

        <button 
          id="admin-submit-close-btn"
          onClick={onClose}
          className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md active:scale-95 transition cursor-pointer"
        >
          {t.close}
        </button>

      </div>
    </div>
  );
}
