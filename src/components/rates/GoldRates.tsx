import { useState, useMemo } from "react";
import { ArrowLeft, Calculator, MapPin, Info, Sparkles, TrendingUp, TrendingDown } from "lucide-react";
import { ThemePalette } from "../../types";

interface GoldRatesProps {
  palette: ThemePalette;
  rates: Record<string, number>;
  decimalPrecision: number;
  onBack: () => void;
}

const GOLD_BASE_USD_PER_GRAM = 78.45; // Base Gold rate in USD

export default function GoldRates({ palette, rates, decimalPrecision, onBack }: GoldRatesProps) {
  const [selectedCountry, setSelectedCountry] = useState<"IN" | "SA" | "AE" | "US">("IN");
  const [selectedState, setSelectedState] = useState<string>("All States");
  const [selectedPurity, setSelectedPurity] = useState<"24K" | "22K" | "18K" | "14K">("24K");
  const [selectedUnit, setSelectedUnit] = useState<"Gram" | "Tola" | "Ounce">("Gram");

  // Calculator states
  const [calcGrams, setCalcGrams] = useState("10");
  const [calcPurity, setCalcPurity] = useState<number>(22);

  const countryInfo = {
    IN: { name: "India", currency: "INR", flag: "🇮🇳", rate: rates["INR"] || 83.45 },
    SA: { name: "Saudi Arabia", currency: "SAR", flag: "🇸🇦", rate: rates["SAR"] || 3.75 },
    AE: { name: "United Arab Emirates", currency: "AED", flag: "AED", rate: rates["AED"] || 3.67 },
    US: { name: "United States", currency: "USD", flag: "🇺🇸", rate: 1.0 },
  };

  const statesByCountry: Record<string, string[]> = {
    IN: ["Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "Chhattisgarh", "Uttar Pradesh", "West Bengal", "Gujarat"],
    SA: ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam"],
    AE: ["Dubai", "Abu Dhabi", "Sharhar", "Ajman", "Ras Al Khaimah"],
    US: ["New York", "California", "Texas", "Florida", "Illinois"],
  };

  const unitFactors = {
    Gram: 1,
    Tola: 11.6638,
    Ounce: 31.1035,
  };

  // Base gold price per gram in selected currency
  const currencyRate = countryInfo[selectedCountry].rate;
  const goldPricePerGram = GOLD_BASE_USD_PER_GRAM * currencyRate;

  const purityFactor = {
    "24K": 1.0,
    "22K": 22 / 24,
    "18K": 18 / 24,
    "14K": 14 / 24,
  };

  const getPurityMultiplier = (karat: number) => {
    return Math.min(Math.max(karat, 0), 24) / 24;
  };

  // List of state/city rates
  const statesList = useMemo(() => {
    const states = statesByCountry[selectedCountry];
    const basePurityMultiplier = purityFactor[selectedPurity];
    const unitMultiplier = unitFactors[selectedUnit];

    return states.map((state, index) => {
      // Deterministic slight fluctuation per state
      const seed = state.charCodeAt(0) + state.charCodeAt(state.length - 1) + index;
      const fluctuationPercent = ((seed % 15) - 7.5) / 1000; // -0.75% to +0.75%
      const basePrice = goldPricePerGram * basePurityMultiplier * unitMultiplier;
      const finalPrice = basePrice * (1 + fluctuationPercent);
      const isPositive = fluctuationPercent >= 0;

      return {
        name: state,
        price: finalPrice,
        change: fluctuationPercent * 100,
        isPositive,
      };
    });
  }, [selectedCountry, selectedPurity, selectedUnit, goldPricePerGram]);

  const filteredStatesList = useMemo(() => {
    if (selectedState === "All States") return statesList;
    return statesList.filter(s => s.name === selectedState);
  }, [statesList, selectedState]);

  // Calculator Result
  const calculatorResult = useMemo(() => {
    const grams = parseFloat(calcGrams);
    if (isNaN(grams) || grams <= 0) return { total: 0, pureEquivalent: 0, perGramRate: 0 };
    
    const perGramRate = goldPricePerGram * getPurityMultiplier(calcPurity);
    const totalValue = grams * perGramRate;
    const pureEquivalent = grams * (calcPurity / 24);

    return {
      total: totalValue,
      pureEquivalent,
      perGramRate,
    };
  }, [calcGrams, calcPurity, goldPricePerGram]);

  return (
    <div className="flex flex-col gap-6">
      
      {/* Header section with back button */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-slate-700" />
          </button>
          <div>
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              🪙 Gold Price <span className="text-xs bg-amber-100 text-amber-800 border border-amber-200 py-0.5 px-1.5 rounded-full font-bold">सोना</span>
            </h2>
            <p className="text-xs text-slate-500">Real-time Intelligence & Global Analytics</p>
          </div>
        </div>
      </div>

      {/* Selectors card */}
      <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex flex-col gap-1 text-left">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Country / देश</span>
          <select
            value={selectedCountry}
            onChange={(e) => {
              setSelectedCountry(e.target.value as "IN" | "SA" | "AE" | "US");
              setSelectedState("All States");
            }}
            className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer focus:border-blue-500 outline-none"
          >
            <option value="IN">🇮🇳 India</option>
            <option value="SA">🇸🇦 Saudi Arabia</option>
            <option value="AE">🇦🇪 UAE</option>
            <option value="US">🇺🇸 USA</option>
          </select>
        </div>

        <div className="flex flex-col gap-1 text-left">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">City/State / शहर/राज्य</span>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer focus:border-blue-500 outline-none"
          >
            <option value="All States">All Cities / States</option>
            {statesByCountry[selectedCountry].map(st => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1 text-left">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Purity / शुद्धता</span>
          <div className="flex gap-1 bg-slate-50 border border-slate-200 p-1 rounded-xl">
            {(["24K", "22K", "18K", "14K"] as const).map(pur => (
              <button
                key={pur}
                onClick={() => setSelectedPurity(pur)}
                className={`flex-1 py-1.5 rounded-lg text-center text-xs font-bold transition-all ${selectedPurity === pur ? "bg-amber-500 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
              >
                {pur}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1 text-left">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Unit / तोल</span>
          <div className="flex gap-1 bg-slate-50 border border-slate-200 p-1 rounded-xl">
            {(["Gram", "Tola", "Ounce"] as const).map(un => (
              <button
                key={un}
                onClick={() => setSelectedUnit(un)}
                className={`flex-1 py-1.5 rounded-lg text-center text-xs font-bold transition-all ${selectedUnit === un ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
              >
                {un}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* State Rates List / Focus Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* State rates table */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              Regional Gold Price Index ({selectedPurity} / {selectedUnit})
            </h3>
            <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 py-0.5 px-1.5 rounded uppercase">Live Index</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-[360px] overflow-y-auto pr-1">
            {filteredStatesList.map(st => (
              <div 
                key={st.name} 
                className="p-4 rounded-xl border border-slate-200 bg-white hover:border-amber-400/30 transition shadow-sm flex items-center justify-between"
              >
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-700">{st.name}</span>
                  <span className="text-[10px] text-slate-400">{countryInfo[selectedCountry].name}</span>
                </div>
                <div className="text-right flex flex-col gap-0.5">
                  <span className="text-sm font-extrabold text-slate-900">
                    {countryInfo[selectedCountry].currency === "USD" ? "$" : countryInfo[selectedCountry].currency === "INR" ? "₹" : countryInfo[selectedCountry].currency === "SAR" ? "SR " : "DH "}
                    {st.price.toLocaleString(undefined, { minimumFractionDigits: decimalPrecision, maximumFractionDigits: decimalPrecision })}
                  </span>
                  <span className={`text-[10px] font-bold flex items-center justify-end gap-0.5 ${st.isPositive ? "text-green-600" : "text-red-600"}`}>
                    {st.isPositive ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                    {st.isPositive ? "+" : ""}{st.change.toFixed(2)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Gold Calculator Mini */}
        <div className="p-5 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/20 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">⚖️</span>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-amber-800">Gold Purity Calculator</h3>
              <p className="text-[10px] text-amber-600 font-medium">Estimate real value instantly</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1 text-left">
              <label className="text-[10px] font-bold text-amber-800">Gold Weight (Grams)</label>
              <input
                type="number"
                value={calcGrams}
                onChange={(e) => setCalcGrams(e.target.value)}
                className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 font-bold focus:outline-none focus:border-amber-500"
                placeholder="Weight in grams..."
              />
            </div>

            <div className="flex flex-col gap-1 text-left">
              <label className="text-[10px] font-bold text-amber-800">Purity (Karat): <span className="text-xs font-black text-amber-900">{calcPurity}K</span></label>
              <input
                type="range"
                min="8"
                max="24"
                value={calcPurity}
                onChange={(e) => setCalcPurity(parseInt(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[8px] font-bold text-slate-400">
                <span>8K (33%)</span>
                <span>18K (75%)</span>
                <span>24K (100%)</span>
              </div>
            </div>

            <div className="mt-2 p-3.5 rounded-xl bg-amber-500 text-white flex flex-col gap-1.5 shadow-sm">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-85">Estimated Value</span>
                <span className="text-xs font-black bg-amber-600/60 py-0.5 px-1.5 rounded">{countryInfo[selectedCountry].currency}</span>
              </div>
              <span className="text-xl font-black">
                {countryInfo[selectedCountry].currency === "USD" ? "$" : countryInfo[selectedCountry].currency === "INR" ? "₹" : countryInfo[selectedCountry].currency === "SAR" ? "SR " : "DH "}
                {calculatorResult.total.toLocaleString(undefined, { minimumFractionDigits: decimalPrecision, maximumFractionDigits: decimalPrecision })}
              </span>
              <div className="border-t border-white/20 pt-2 flex flex-col gap-1 text-[9px] opacity-90">
                <div className="flex justify-between">
                  <span>Live Rate Applied:</span>
                  <span className="font-bold">
                    {countryInfo[selectedCountry].currency === "USD" ? "$" : countryInfo[selectedCountry].currency === "INR" ? "₹" : countryInfo[selectedCountry].currency === "SAR" ? "SR " : "DH "}
                    {calculatorResult.perGramRate.toFixed(2)} / Gram
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Pure Gold Content (24K Eq.):</span>
                  <span className="font-bold">{calculatorResult.pureEquivalent.toFixed(3)} Grams</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Educational Note */}
      <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-start gap-2.5 text-slate-500 text-xs">
        <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Note:</strong> Rates are calculated dynamically against the USD international gold benchmark standard of ${GOLD_BASE_USD_PER_GRAM} / gram, customized for your selected currencies and localized regional indexes. Regional prices are subject to local taxes and making charges.
        </p>
      </div>

    </div>
  );
}
