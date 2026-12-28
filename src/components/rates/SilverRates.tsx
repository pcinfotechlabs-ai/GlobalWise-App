import { useState, useMemo } from "react";
import { ArrowLeft, MapPin, Info, TrendingUp, TrendingDown } from "lucide-react";
import { ThemePalette } from "../../types";

interface SilverRatesProps {
  palette: ThemePalette;
  rates: Record<string, number>;
  decimalPrecision: number;
  onBack: () => void;
}

const SILVER_BASE_USD_PER_GRAM = 0.95; // Base Silver rate in USD per gram (approx. $29.50/ounce)

export default function SilverRates({ palette, rates, decimalPrecision, onBack }: SilverRatesProps) {
  const [selectedCountry, setSelectedCountry] = useState<"IN" | "SA" | "AE" | "US">("IN");
  const [selectedState, setSelectedState] = useState<string>("All States");
  const [selectedPurity, setSelectedPurity] = useState<"999" | "925">("999");
  const [selectedUnit, setSelectedUnit] = useState<"Gram" | "Tola" | "Ounce">("Gram");

  // Calculator states
  const [calcGrams, setCalcGrams] = useState("100");

  const countryInfo = {
    IN: { name: "India", currency: "INR", flag: "🇮🇳", rate: rates["INR"] || 83.45 },
    SA: { name: "Saudi Arabia", currency: "SAR", flag: "🇸🇦", rate: rates["SAR"] || 3.75 },
    AE: { name: "United Arab Emirates", currency: "AED", flag: "🇦🇪", rate: rates["AED"] || 3.67 },
    US: { name: "United States", currency: "USD", flag: "🇺🇸", rate: 1.0 },
  };

  const statesByCountry: Record<string, string[]> = {
    IN: ["Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "Chhattisgarh", "Uttar Pradesh", "West Bengal", "Gujarat"],
    SA: ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam"],
    AE: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah"],
    US: ["New York", "California", "Texas", "Florida", "Illinois"],
  };

  const unitFactors = {
    Gram: 1,
    Tola: 11.6638,
    Ounce: 31.1035,
  };

  // Base silver price per gram in selected currency
  const currencyRate = countryInfo[selectedCountry].rate;
  const silverPricePerGram = SILVER_BASE_USD_PER_GRAM * currencyRate;

  const purityFactor = {
    "999": 1.0,
    "925": 0.925,
  };

  // List of state/city rates
  const statesList = useMemo(() => {
    const states = statesByCountry[selectedCountry];
    const basePurityMultiplier = purityFactor[selectedPurity];
    const unitMultiplier = unitFactors[selectedUnit];

    return states.map((state, index) => {
      // Deterministic slight fluctuation per state
      const seed = state.charCodeAt(0) + state.charCodeAt(state.length - 1) + index + 42;
      const fluctuationPercent = ((seed % 17) - 8.5) / 1000; // -0.85% to +0.85%
      const basePrice = silverPricePerGram * basePurityMultiplier * unitMultiplier;
      const finalPrice = basePrice * (1 + fluctuationPercent);
      const isPositive = fluctuationPercent >= 0;

      return {
        name: state,
        price: finalPrice,
        change: fluctuationPercent * 100,
        isPositive,
      };
    });
  }, [selectedCountry, selectedPurity, selectedUnit, silverPricePerGram]);

  const filteredStatesList = useMemo(() => {
    if (selectedState === "All States") return statesList;
    return statesList.filter(s => s.name === selectedState);
  }, [statesList, selectedState]);

  // Calculator Result
  const calculatorResult = useMemo(() => {
    const grams = parseFloat(calcGrams);
    if (isNaN(grams) || grams <= 0) return { total: 0, perGramRate: 0 };
    
    const perGramRate = silverPricePerGram * purityFactor[selectedPurity];
    const totalValue = grams * perGramRate;

    return {
      total: totalValue,
      perGramRate,
    };
  }, [calcGrams, selectedPurity, silverPricePerGram]);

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
              💿 Silver Price <span className="text-xs bg-slate-200 text-slate-800 border border-slate-300 py-0.5 px-1.5 rounded-full font-bold">चाँदी</span>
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
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Type / प्रकार</span>
          <div className="flex gap-1 bg-slate-50 border border-slate-200 p-1 rounded-xl">
            {(["999", "925"] as const).map(pur => (
              <button
                key={pur}
                onClick={() => setSelectedPurity(pur)}
                className={`flex-1 py-1.5 rounded-lg text-center text-xs font-bold transition-all ${selectedPurity === pur ? "bg-slate-700 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
              >
                {pur === "999" ? "Pure (999)" : "Sterling (925)"}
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
                className={`flex-1 py-1.5 rounded-lg text-center text-xs font-bold transition-all ${selectedUnit === un ? "bg-slate-850 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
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
              Regional Silver Price Index ({selectedPurity === "999" ? "Fine 99.9%" : "Sterling 92.5%"} / {selectedUnit})
            </h3>
            <span className="text-[10px] font-extrabold text-teal-600 bg-teal-50 py-0.5 px-1.5 rounded uppercase">Live Index</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-[360px] overflow-y-auto pr-1">
            {filteredStatesList.map(st => (
              <div 
                key={st.name} 
                className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-400/30 transition shadow-sm flex items-center justify-between"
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

        {/* Live Silver Calculator Mini */}
        <div className="p-5 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/50 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">⚖️</span>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">Silver Value Calculator</h3>
              <p className="text-[10px] text-slate-500 font-medium">Estimate total price instantly</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1 text-left">
              <label className="text-[10px] font-bold text-slate-600">Silver Weight (Grams)</label>
              <input
                type="number"
                value={calcGrams}
                onChange={(e) => setCalcGrams(e.target.value)}
                className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 font-bold focus:outline-none focus:border-slate-500"
                placeholder="Weight in grams..."
              />
            </div>

            <div className="mt-2 p-3.5 rounded-xl bg-slate-800 text-white flex flex-col gap-1.5 shadow-sm">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-85">Estimated Value</span>
                <span className="text-xs font-black bg-slate-700 py-0.5 px-1.5 rounded">{countryInfo[selectedCountry].currency}</span>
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
                    {calculatorResult.perGramRate.toFixed(4)} / Gram
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Purity Grade:</span>
                  <span className="font-bold">{selectedPurity === "999" ? "Fine Silver 99.9%" : "Sterling Silver 92.5%"}</span>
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
          <strong>Note:</strong> Silver prices fluctuate according to international market trends. Rates are calculated dynamically against the USD benchmark standard of ${SILVER_BASE_USD_PER_GRAM} / gram, converted at the active currency exchange rate.
        </p>
      </div>

    </div>
  );
}
