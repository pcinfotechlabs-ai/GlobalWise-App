import { useState } from "react";
import { Globe, Landmark, ArrowRight } from "lucide-react";
import { Translation, ThemePalette } from "../types";

// Sub-views
import GoldRates from "./rates/GoldRates";
import SilverRates from "./rates/SilverRates";
import CryptoMarket from "./rates/CryptoMarket";
import FuelPrices from "./rates/FuelPrices";
import StockMarket from "./rates/StockMarket";
import FinancialCalculators from "./rates/FinancialCalculators";
import TravelForex from "./rates/TravelForex";

interface RatesTabProps {
  t: Translation;
  palette: ThemePalette;
  rates: Record<string, number>;
  decimalPrecision: number;
}

type ActiveSubView = "dashboard" | "gold" | "silver" | "crypto" | "fuel" | "stocks" | "tools" | "travel";

export default function RatesTab({ t, palette, rates, decimalPrecision }: RatesTabProps) {
  const [activeSubView, setActiveSubView] = useState<ActiveSubView>("dashboard");

  // Handle back to main rates dashboard
  const handleBack = () => {
    setActiveSubView("dashboard");
  };

  // Render active sub-view
  if (activeSubView === "gold") {
    return (
      <div className={`p-6 md:p-8 rounded-3xl border ${palette.cardBg} shadow-sm transition`}>
        <GoldRates palette={palette} rates={rates} decimalPrecision={decimalPrecision} onBack={handleBack} />
      </div>
    );
  }

  if (activeSubView === "silver") {
    return (
      <div className={`p-6 md:p-8 rounded-3xl border ${palette.cardBg} shadow-sm transition`}>
        <SilverRates palette={palette} rates={rates} decimalPrecision={decimalPrecision} onBack={handleBack} />
      </div>
    );
  }

  if (activeSubView === "crypto") {
    return (
      <div className={`p-6 md:p-8 rounded-3xl border ${palette.cardBg} shadow-sm transition`}>
        <CryptoMarket palette={palette} rates={rates} decimalPrecision={decimalPrecision} onBack={handleBack} />
      </div>
    );
  }

  if (activeSubView === "fuel") {
    return (
      <div className={`p-6 md:p-8 rounded-3xl border ${palette.cardBg} shadow-sm transition`}>
        <FuelPrices palette={palette} rates={rates} decimalPrecision={decimalPrecision} onBack={handleBack} />
      </div>
    );
  }

  if (activeSubView === "stocks") {
    return (
      <div className={`p-6 md:p-8 rounded-3xl border ${palette.cardBg} shadow-sm transition`}>
        <StockMarket palette={palette} rates={rates} decimalPrecision={decimalPrecision} onBack={handleBack} />
      </div>
    );
  }

  if (activeSubView === "tools") {
    return (
      <div className={`p-6 md:p-8 rounded-3xl border ${palette.cardBg} shadow-sm transition`}>
        <FinancialCalculators palette={palette} rates={rates} decimalPrecision={decimalPrecision} onBack={handleBack} />
      </div>
    );
  }

  if (activeSubView === "travel") {
    return (
      <div className={`p-6 md:p-8 rounded-3xl border ${palette.cardBg} shadow-sm transition`}>
        <TravelForex palette={palette} rates={rates} decimalPrecision={decimalPrecision} onBack={handleBack} />
      </div>
    );
  }

  // Otherwise, render main dashboard
  return (
    <div className={`p-6 md:p-8 rounded-3xl border ${palette.cardBg} shadow-sm flex flex-col gap-8 relative overflow-hidden text-left`}>
      
      {/* Decorative background visual */}
      <span className="absolute -left-16 -bottom-16 h-36 w-36 rounded-full bg-blue-500/5 blur-3xl pointer-events-none"></span>

      {/* Title & Banner Header */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-900">Global Market Rates</h2>
        <p className="text-xs text-slate-500 mt-1">Real-time commodity feeds, indices, tools, and visual rates calculators.</p>
      </div>

      {/* DASHBOARD DIRECTORY SECTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Category 1: Markets & Prices */}
        <div className="flex flex-col gap-3.5">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 pb-2">
            <Globe className="w-4 h-4 text-slate-400" /> Markets & Prices / बाज़ार और दरें
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { id: "gold" as ActiveSubView, title: "Gold Price", sub: "सोना दरें", icon: "🪙", color: "from-amber-50 to-amber-100/50 hover:border-amber-400/40" },
              { id: "silver" as ActiveSubView, title: "Silver Price", sub: "चाँदी दरें", icon: "💿", color: "from-slate-50 to-slate-100/50 hover:border-slate-400/40" },
              { id: "crypto" as ActiveSubView, title: "Crypto Market", sub: "क्रिप्टो बाज़ार", icon: "📊", color: "from-purple-50 to-purple-100/50 hover:border-purple-400/40" },
              { id: "fuel" as ActiveSubView, title: "Fuel Prices", sub: "पेट्रोल-डीज़ल", icon: "⛽", color: "from-red-50 to-red-100/50 hover:border-red-400/40" },
              { id: "stocks" as ActiveSubView, title: "Stock Market", sub: "शेयर बाज़ार", icon: "📈", color: "from-blue-50 to-blue-100/50 hover:border-blue-400/40" }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveSubView(item.id)}
                className={`p-4 rounded-xl border border-slate-200 bg-gradient-to-br ${item.color} text-left flex items-center justify-between group cursor-pointer transition hover:shadow-sm hover:-translate-y-0.5 active:scale-95`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h4 className="text-xs font-black text-slate-800 leading-tight group-hover:text-blue-600 transition-colors">{item.title}</h4>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">{item.sub}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition" />
              </button>
            ))}
          </div>
        </div>

        {/* Category 2: Tools & Utilities */}
        <div className="flex flex-col gap-3.5">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 pb-2">
            <Landmark className="w-4 h-4 text-slate-400" /> Tools & Utilities / टूल्स और सेवाएँ
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { id: "tools" as ActiveSubView, title: "Calculators", sub: "वित्तीय कैलकुलेटर", icon: "🧮", color: "from-indigo-50 to-indigo-100/50 hover:border-indigo-400/40" },
              { id: "travel" as ActiveSubView, title: "Visa & Forex", sub: "विज़ा / Forex", icon: "✈️", color: "from-emerald-50 to-emerald-100/50 hover:border-emerald-400/40" }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveSubView(item.id)}
                className={`p-4 rounded-xl border border-slate-200 bg-gradient-to-br ${item.color} text-left flex items-center justify-between group cursor-pointer transition hover:shadow-sm hover:-translate-y-0.5 active:scale-95`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h4 className="text-xs font-black text-slate-800 leading-tight group-hover:text-blue-600 transition-colors">{item.title}</h4>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">{item.sub}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition" />
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
