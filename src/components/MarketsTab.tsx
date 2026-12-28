import { useState, useMemo } from "react";
import { ArrowLeft, RefreshCw, ChevronDown, Check, TrendingUp, TrendingDown, MapPin, Plus, X, ShieldCheck, Flame, Layers } from "lucide-react";

interface MarketsTabProps {
  rates?: Record<string, number>;
}

export default function MarketsTab({ rates }: MarketsTabProps) {
  const [subView, setSubView] = useState<"dashboard" | "gold" | "silver" | "fuel">("dashboard");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Gold Rate View states (matches video 00:50 - 01:00)
  const [selectedCountry, setSelectedCountry] = useState<string>("Saudi Arabia (SAR)");
  const [selectedCity, setSelectedCity] = useState<string>("All Cities / States");
  const [selectedPurity, setSelectedPurity] = useState<"24K" | "22K" | "18K" | "14K">("24K");
  const [selectedUnit, setSelectedUnit] = useState<"Gram" | "Tola" | "Ounce">("Gram");

  // Country dropdown toggle
  const [showCountryMenu, setShowCountryMenu] = useState(false);
  const [showCityMenu, setShowCityMenu] = useState(false);

  // FAB Buy Gold/Silver menu
  const [showFabMenu, setShowFabMenu] = useState(false);
  const [buyModalType, setBuyModalType] = useState<"gold" | "silver" | null>(null);
  const [buyGrams, setBuyGrams] = useState("10");

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 600);
  };

  const countries = [
    { name: "Saudi Arabia (SAR)", currency: "SAR", flag: "🇸🇦", baseRate: 529.94 },
    { name: "Bahrain (BHD)", currency: "BHD", flag: "🇧🇭", baseRate: 53.14 },
    { name: "United Arab Emirates (AED)", currency: "AED", flag: "🇦🇪", baseRate: 518.50 },
    { name: "India (INR)", currency: "INR", flag: "🇮🇳", baseRate: 11820.00 },
    { name: "Kuwait (KWD)", currency: "KWD", flag: "🇰🇼", baseRate: 43.20 },
    { name: "Oman (OMR)", currency: "OMR", flag: "🇴🇲", baseRate: 54.50 },
    { name: "Qatar (QAR)", currency: "QAR", flag: "🇶🇦", baseRate: 515.20 }
  ];

  const currentCountryData = useMemo(() => {
    return countries.find((c) => c.name === selectedCountry) || countries[0];
  }, [selectedCountry]);

  const cities = [
    "All Cities / States",
    "Riyadh Province",
    "Makkah Province (Mecca)",
    "Madinah Province (Medina)",
    "Eastern Province (Sharqiyah)",
    "Asir Province",
    "Tabuk Province"
  ];

  // Purity multiplier
  const purityMultipliers = {
    "24K": 1.0,
    "22K": 22 / 24,
    "18K": 18 / 24,
    "14K": 14 / 24
  };

  // Unit multiplier
  const unitMultipliers = {
    Gram: 1,
    Tola: 11.6638,
    Ounce: 31.1035
  };

  const activeBasePerGram = currentCountryData.baseRate * purityMultipliers[selectedPurity] * unitMultipliers[selectedUnit];

  // City list with rates
  const cityRates = useMemo(() => {
    return [
      {
        name: "Riyadh Province",
        price: activeBasePerGram,
        change: "-0.18%",
        isDown: true,
        isLowest: true
      },
      {
        name: "Makkah Province (Mecca)",
        price: activeBasePerGram * 1.003,
        change: "-0.18%",
        isDown: true,
        isLowest: false
      },
      {
        name: "Madinah Province (Medina)",
        price: activeBasePerGram * 1.002,
        change: "-0.18%",
        isDown: true,
        isLowest: false
      },
      {
        name: "Eastern Province (Sharqiyah)",
        price: activeBasePerGram * 0.999,
        change: "+0.35%",
        isDown: false,
        isLowest: false
      }
    ];
  }, [activeBasePerGram]);

  // ----------------------------------------------------
  // SUB-VIEW: GOLD RATE DETAIL (matches video 00:50 - 01:00)
  // ----------------------------------------------------
  if (subView === "gold") {
    return (
      <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left relative pb-20">
        {/* Top Header */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <button
            onClick={() => setSubView("dashboard")}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm p-0.5 shrink-0">
              <img 
                src="/logo.png" 
                alt="Global Wise" 
                className="w-full h-full object-contain" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-900 leading-tight">Gold Rate</h1>
              <p className="text-[11px] text-slate-400">Global Wise Live Commodity Index</p>
            </div>
          </div>
        </div>

        {/* Select Country / Region Dropdown */}
        <div className="relative">
          <label className="text-[11px] font-bold text-slate-500 block mb-1">Select Country / Region</label>
          <button
            onClick={() => {
              setShowCountryMenu(!showCountryMenu);
              setShowCityMenu(false);
            }}
            className="w-full p-3.5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between shadow-sm cursor-pointer"
          >
            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
              <span>{currentCountryData.flag}</span>
              <span>{currentCountryData.name}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {showCountryMenu && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-30 space-y-1">
              {countries.map((c) => (
                <button
                  key={c.name}
                  onClick={() => {
                    setSelectedCountry(c.name);
                    setShowCountryMenu(false);
                  }}
                  className="w-full p-2.5 rounded-xl flex items-center justify-between text-xs font-bold hover:bg-emerald-50 hover:text-emerald-700 transition"
                >
                  <span className="flex items-center gap-2">
                    <span>{c.flag}</span>
                    <span>{c.name}</span>
                  </span>
                  {selectedCountry === c.name && <Check className="w-4 h-4 text-emerald-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Select City / State Dropdown */}
        <div className="relative">
          <label className="text-[11px] font-bold text-slate-500 block mb-1">Select City / State</label>
          <button
            onClick={() => {
              setShowCityMenu(!showCityMenu);
              setShowCountryMenu(false);
            }}
            className="w-full p-3.5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between shadow-sm cursor-pointer"
          >
            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>{selectedCity}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {showCityMenu && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-30 space-y-1 max-h-48 overflow-y-auto">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => {
                    setSelectedCity(city);
                    setShowCityMenu(false);
                  }}
                  className="w-full p-2.5 rounded-xl flex items-center justify-between text-xs font-bold hover:bg-emerald-50 hover:text-emerald-700 transition text-left"
                >
                  <span>{city}</span>
                  {selectedCity === city && <Check className="w-4 h-4 text-emerald-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Purity & Unit Selection Pills (matches video 00:54) */}
        <div className="grid grid-cols-2 gap-3">
          {/* Purity */}
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Purity / शुद्धता
            </span>
            <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-xl">
              {(["24K", "22K", "18K", "14K"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPurity(p)}
                  className={`py-1.5 rounded-lg text-center text-xs font-black transition cursor-pointer ${
                    selectedPurity === p
                      ? "bg-[#037A68] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Unit */}
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Unit / तोल
            </span>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl">
              {(["Gram", "Tola", "Ounce"] as const).map((u) => (
                <button
                  key={u}
                  onClick={() => setSelectedUnit(u)}
                  className={`py-1.5 rounded-lg text-center text-xs font-black transition cursor-pointer ${
                    selectedUnit === u
                      ? "bg-[#037A68] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* City Rate Cards List (matches video 00:53 - 00:58) */}
        <div className="space-y-3">
          {cityRates.map((c) => (
            <div
              key={c.name}
              className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span className="font-extrabold text-slate-900 text-xs">{c.name}</span>
                  <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                    ✓ Verified
                  </span>
                </div>
                {c.isLowest && (
                  <span className="text-[9px] font-black uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    LOWEST
                  </span>
                )}
              </div>

              <div className="text-[10px] text-slate-400">Last Updated: Just Now (Live Feed)</div>

              <div className="flex items-baseline justify-between pt-1 border-t border-slate-50">
                <div>
                  <span className="text-xs font-bold text-slate-500">
                    {selectedPurity} Gold ({selectedUnit})
                  </span>
                  <div className="text-lg font-black text-slate-900">
                    {c.price.toFixed(2)} {currentCountryData.currency}
                  </div>
                </div>

                <div className={`flex items-center gap-1 font-bold text-xs ${c.isDown ? "text-red-500" : "text-emerald-600"}`}>
                  {c.isDown ? <TrendingDown className="w-3.5 h-3.5" /> : <TrendingUp className="w-3.5 h-3.5" />}
                  <span>{c.change}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Action Button '+' (matches video 00:58 - 01:00) */}
        <div className="fixed bottom-20 right-6 z-40">
          <div className="relative">
            {showFabMenu && (
              <div className="absolute bottom-16 right-0 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 min-w-[150px] space-y-1 mb-2">
                <button
                  onClick={() => {
                    setBuyModalType("gold");
                    setShowFabMenu(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl font-bold text-xs text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
                >
                  Buy Gold
                </button>
                <button
                  onClick={() => {
                    setBuyModalType("silver");
                    setShowFabMenu(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl font-bold text-xs text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
                >
                  Buy Silver
                </button>
              </div>
            )}

            <button
              onClick={() => setShowFabMenu(!showFabMenu)}
              className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl transition-transform active:scale-90 cursor-pointer ${
                showFabMenu ? "bg-slate-800 rotate-45" : "bg-[#037A68]"
              }`}
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* BUY GOLD / SILVER INVOICE MODAL */}
        {buyModalType && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 text-left space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-black text-slate-900">
                  Buy {buyModalType === "gold" ? "Gold" : "Silver"} Estimate
                </h3>
                <button onClick={() => setBuyModalType(null)} className="p-1 text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">Weight in Grams</label>
                <input
                  type="number"
                  value={buyGrams}
                  onChange={(e) => setBuyGrams(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 font-mono font-bold text-sm"
                />
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Spot Price ({buyGrams}g):</span>
                  <span className="font-bold text-slate-900">
                    {((parseFloat(buyGrams) || 0) * (buyModalType === "gold" ? 529.94 : 7.90)).toFixed(2)} SAR
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Making & Hallmarking:</span>
                  <span className="font-bold text-slate-900">
                    {((parseFloat(buyGrams) || 0) * 15).toFixed(2)} SAR
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>VAT (15% Saudi Arabia):</span>
                  <span className="font-bold text-slate-900">
                    {((parseFloat(buyGrams) || 0) * (buyModalType === "gold" ? 529.94 : 7.90) * 0.15).toFixed(2)} SAR
                  </span>
                </div>
                <div className="flex justify-between text-slate-900 font-black text-sm pt-2 border-t border-emerald-200">
                  <span>Total Payable:</span>
                  <span className="text-[#037A68]">
                    {((parseFloat(buyGrams) || 0) * (buyModalType === "gold" ? 529.94 : 7.90) * 1.15 + (parseFloat(buyGrams) || 0) * 15).toFixed(2)} SAR
                  </span>
                </div>
              </div>

              <button
                onClick={() => setBuyModalType(null)}
                className="w-full py-3 rounded-xl bg-[#037A68] text-white font-bold text-sm hover:bg-[#026656] shadow"
              >
                Proceed with Jeweller Order
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ----------------------------------------------------
  // MAIN DASHBOARD (matches video 00:48 - 00:50)
  // ----------------------------------------------------
  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left">
      {/* Title & Refresh Icon */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm p-0.5 shrink-0">
            <img 
              src="/logo.png" 
              alt="Global Wise" 
              className="w-full h-full object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight leading-none">Explore rates</h1>
            <p className="text-[10px] text-emerald-700 font-bold flex items-center gap-1.5 mt-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Market Rates (Auto-sync)
            </p>
          </div>
        </div>
        <button
          onClick={handleRefresh}
          className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
        >
          <RefreshCw className={`w-5 h-5 text-slate-600 ${isRefreshing ? "animate-spin text-emerald-600" : ""}`} />
        </button>
      </div>

      {/* Top 2 Banner Cards: Gold & Silver (matches video 00:49) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Gold Banner */}
        <div
          onClick={() => setSubView("gold")}
          className="p-4 rounded-3xl bg-amber-50/70 border border-amber-200/80 hover:border-amber-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between h-28"
        >
          <div className="flex items-center justify-between">
            <span className="text-2xl">🪙</span>
            <span className="text-[10px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-200 text-amber-900">
              GOLD BAR
            </span>
          </div>
          <div>
            <h3 className="text-xs font-black text-slate-800">Gold</h3>
            <span className="text-base font-black text-slate-900 tracking-tight">529.94 SAR</span>
          </div>
        </div>

        {/* Silver Banner */}
        <div
          onClick={() => setSubView("gold")}
          className="p-4 rounded-3xl bg-slate-50 border border-slate-200 hover:border-slate-300 hover:shadow-md transition cursor-pointer flex flex-col justify-between h-28"
        >
          <div className="flex items-center justify-between">
            <span className="text-2xl">💿</span>
            <span className="text-[10px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-200 text-slate-800">
              SILVER BAR
            </span>
          </div>
          <div>
            <h3 className="text-xs font-black text-slate-800">Silver</h3>
            <span className="text-base font-black text-slate-900 tracking-tight">7.90 SAR</span>
          </div>
        </div>
      </div>

      {/* Middle Banner: Fuel & Energy (matches video 00:49) */}
      <div
        onClick={() => setSubView("gold")}
        className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between cursor-pointer hover:border-emerald-500 transition"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
            <Flame className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-xs font-black text-slate-900">Fuel & Energy</h3>
            <p className="text-[10px] text-slate-400 font-semibold">Petrol 98 • Petrol 91 • Diesel</p>
          </div>
        </div>
        <span className="text-sm font-black text-emerald-800">2.18 SAR</span>
      </div>

      {/* Feed List Cards (matches video 00:49) */}
      <div className="space-y-3">
        {/* Card 1: Gold 24K */}
        <div
          onClick={() => setSubView("gold")}
          className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between cursor-pointer hover:border-amber-400 transition"
        >
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm">🪙</span>
              <h4 className="text-xs font-black text-slate-900">Gold • 24K / gram</h4>
            </div>
            <div className="text-base font-black text-slate-900 mt-1">529.94 SAR</div>
            <span className="text-[10px] text-slate-400">Updated just now</span>
          </div>
          <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded-lg">
            -0.18%
          </span>
        </div>

        {/* Card 2: Silver 999 */}
        <div
          onClick={() => setSubView("gold")}
          className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between cursor-pointer hover:border-slate-300 transition"
        >
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm">💿</span>
              <h4 className="text-xs font-black text-slate-900">Silver • 999 Fine / gram</h4>
            </div>
            <div className="text-base font-black text-slate-900 mt-1">7.90 SAR</div>
            <span className="text-[10px] text-slate-400">Updated just now</span>
          </div>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
            +0.42%
          </span>
        </div>

        {/* Card 3: Fuel Petrol 98 */}
        <div
          onClick={() => setSubView("gold")}
          className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between cursor-pointer hover:border-emerald-300 transition"
        >
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm">⛽</span>
              <h4 className="text-xs font-black text-slate-900">Fuel • Petrol 98 / Liter</h4>
            </div>
            <div className="text-base font-black text-slate-900 mt-1">4.49 SAR</div>
            <span className="text-[10px] text-slate-400">Updated today</span>
          </div>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">
            0.00%
          </span>
        </div>
      </div>
    </div>
  );
}
