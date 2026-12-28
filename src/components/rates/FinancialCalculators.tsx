import { useState, useMemo } from "react";
import { ArrowLeft, Calculator, Info, Landmark, Percent, RefreshCw } from "lucide-react";
import { ThemePalette } from "../../types";

interface FinancialCalculatorsProps {
  palette: ThemePalette;
  rates: Record<string, number>;
  decimalPrecision: number;
  onBack: () => void;
}

const GOLD_BASE_USD_PER_GRAM = 78.45; // Benchmark gold rate

export default function FinancialCalculators({ palette, rates, decimalPrecision, onBack }: FinancialCalculatorsProps) {
  const [selectedCurrency, setSelectedCurrency] = useState<"INR" | "USD" | "SAR" | "AED">("INR");

  // Gold Jewelry Price Calculator States
  const [goldKarat, setGoldKarat] = useState<"24K" | "22K" | "18K" | "14K">("22K");
  const [goldWeight, setGoldWeight] = useState("10");
  const [makingChargesPercent, setMakingChargesPercent] = useState("12");
  const [taxPercent, setTaxPercent] = useState("3");

  // Loan EMI Calculator States
  const [loanAmount, setLoanAmount] = useState("100000");
  const [loanInterest, setLoanInterest] = useState("9.5");
  const [loanTenure, setLoanTenure] = useState("12");

  // Basic Calculator States
  const [calcInput, setCalcInput] = useState("");
  const [calcResult, setCalcResult] = useState("");

  const currencySymbols = {
    INR: "₹",
    USD: "$",
    SAR: "SR ",
    AED: "DH "
  };

  const currencyRate = selectedCurrency === "USD" ? 1.0 : (rates[selectedCurrency] || 1.0);

  // 1. Jewelry Price Calculation
  const jewelryPriceResult = useMemo(() => {
    const weight = parseFloat(goldWeight);
    const making = parseFloat(makingChargesPercent);
    const tax = parseFloat(taxPercent);

    if (isNaN(weight) || weight <= 0) return { rawPrice: 0, makingPrice: 0, taxPrice: 0, total: 0 };

    const purityMultiplier = goldKarat === "24K" ? 1.0 : goldKarat === "22K" ? 22 / 24 : goldKarat === "18K" ? 18 / 24 : 14 / 24;
    const baseGoldPricePerGram = GOLD_BASE_USD_PER_GRAM * currencyRate;
    const goldPriceForPurity = baseGoldPricePerGram * purityMultiplier;

    const rawPrice = weight * goldPriceForPurity;
    const makingPrice = rawPrice * (isNaN(making) ? 0 : making / 100);
    const subtotal = rawPrice + makingPrice;
    const taxPrice = subtotal * (isNaN(tax) ? 0 : tax / 100);
    const total = subtotal + taxPrice;

    return {
      rawPrice,
      makingPrice,
      taxPrice,
      total
    };
  }, [goldKarat, goldWeight, makingChargesPercent, taxPercent, currencyRate]);

  // 2. Loan EMI Calculation
  const loanEMIResult = useMemo(() => {
    const principal = parseFloat(loanAmount);
    const annualRate = parseFloat(loanInterest);
    const months = parseInt(loanTenure);

    if (isNaN(principal) || principal <= 0 || isNaN(annualRate) || annualRate <= 0 || isNaN(months) || months <= 0) {
      return { emi: 0, totalInterest: 0, totalPayment: 0 };
    }

    const monthlyRate = annualRate / 12 / 100;
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    return {
      emi,
      totalInterest,
      totalPayment
    };
  }, [loanAmount, loanInterest, loanTenure]);

  // 3. Basic Calculator Actions
  const handleCalcBtn = (value: string) => {
    if (value === "C") {
      setCalcInput("");
      setCalcResult("");
    } else if (value === "=") {
      try {
        // Safe evaluation of basic mathematical strings
        if (!calcInput) return;
        const sanitized = calcInput.replace(/[^0-9+\-*/.]/g, "");
        const evalResult = Function(`"use strict"; return (${sanitized})`)();
        setCalcResult(String(evalResult));
      } catch (err) {
        setCalcResult("Error");
      }
    } else {
      setCalcInput(prev => prev + value);
    }
  };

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
              🧮 Financial Calculators <span className="text-xs bg-indigo-100 text-indigo-800 border border-indigo-200 py-0.5 px-1.5 rounded-full font-bold">कैलकुलेटर</span>
            </h2>
            <p className="text-xs text-slate-500">Real-time Intelligence & Global Analytics</p>
          </div>
        </div>

        {/* Global Currency Selection inside Calculators */}
        <div className="flex flex-col gap-1 text-left">
          <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">Target Currency</span>
          <select
            value={selectedCurrency}
            onChange={(e) => setSelectedCurrency(e.target.value as any)}
            className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer outline-none focus:border-blue-500 shadow-sm"
          >
            <option value="INR">🇮🇳 INR (₹)</option>
            <option value="USD">🇺🇸 USD ($)</option>
            <option value="SAR">🇸🇦 SAR (SR)</option>
            <option value="AED">🇦🇪 AED (Dh)</option>
          </select>
        </div>
      </div>

      {/* Main Grid for Three Calculators */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 1. Gold Jewelry Price Calculator */}
        <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-4 text-left">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
            <span>⚜️</span> Gold Jewelry Estimator
          </h3>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Karat Purity</label>
              <select
                value={goldKarat}
                onChange={(e) => setGoldKarat(e.target.value as any)}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 outline-none cursor-pointer"
              >
                <option value="24K">24 Karat (99.9%)</option>
                <option value="22K">22 Karat (91.6%)</option>
                <option value="18K">18 Karat (75.0%)</option>
                <option value="14K">14 Karat (58.3%)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Gold Weight (Grams)</label>
              <input
                type="number"
                value={goldWeight}
                onChange={(e) => setGoldWeight(e.target.value)}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 outline-none"
                placeholder="Grams weight..."
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Making Charges (%)</label>
              <input
                type="number"
                value={makingChargesPercent}
                onChange={(e) => setMakingChargesPercent(e.target.value)}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 outline-none"
                placeholder="Making fee..."
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Taxes & GST (%)</label>
              <input
                type="number"
                value={taxPercent}
                onChange={(e) => setTaxPercent(e.target.value)}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 outline-none"
                placeholder="Taxes..."
              />
            </div>

            <div className="mt-2 p-4 rounded-xl bg-amber-500 text-white flex flex-col gap-1 shadow-sm">
              <span className="text-[10px] font-bold uppercase opacity-85">Total Jewelry Estimate</span>
              <span className="text-xl font-black">
                {currencySymbols[selectedCurrency]}
                {jewelryPriceResult.total.toLocaleString(undefined, { minimumFractionDigits: decimalPrecision, maximumFractionDigits: decimalPrecision })}
              </span>
              <div className="border-t border-white/20 pt-2 flex flex-col gap-1 text-[9px] opacity-90 mt-1">
                <div className="flex justify-between">
                  <span>Raw Metal Cost:</span>
                  <span>{currencySymbols[selectedCurrency]}{jewelryPriceResult.rawPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Making Fee:</span>
                  <span>{currencySymbols[selectedCurrency]}{jewelryPriceResult.makingPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax Amount:</span>
                  <span>{currencySymbols[selectedCurrency]}{jewelryPriceResult.taxPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Loan EMI Calculator */}
        <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-4 text-left">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
            <Landmark className="w-4 h-4 text-blue-600" />
            Loan EMI Calculator
          </h3>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Loan Principal Amount</label>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 outline-none"
                placeholder="Amount in selected currency..."
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Annual Interest Rate (%)</label>
              <input
                type="number"
                value={loanInterest}
                step="0.1"
                onChange={(e) => setLoanInterest(e.target.value)}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 outline-none"
                placeholder="Annual %..."
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Tenure duration (Months)</label>
              <input
                type="number"
                value={loanTenure}
                onChange={(e) => setLoanTenure(e.target.value)}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 outline-none"
                placeholder="Months..."
              />
            </div>

            <div className="mt-2 p-4 rounded-xl bg-blue-600 text-white flex flex-col gap-1 shadow-sm">
              <span className="text-[10px] font-bold uppercase opacity-85">Monthly Installment (EMI)</span>
              <span className="text-xl font-black">
                {currencySymbols[selectedCurrency]}
                {loanEMIResult.emi.toLocaleString(undefined, { minimumFractionDigits: decimalPrecision, maximumFractionDigits: decimalPrecision })}
                <span className="text-xs font-semibold"> / Month</span>
              </span>
              <div className="border-t border-white/20 pt-2 flex flex-col gap-1 text-[9px] opacity-90 mt-1">
                <div className="flex justify-between">
                  <span>Principal Loan Amount:</span>
                  <span>{currencySymbols[selectedCurrency]}{parseFloat(loanAmount || "0").toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Interest Owed:</span>
                  <span>{currencySymbols[selectedCurrency]}{loanEMIResult.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-1">
                  <span>Total Repayment:</span>
                  <span>{currencySymbols[selectedCurrency]}{loanEMIResult.totalPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Basic Interactive Calculator */}
        <div className="p-5 rounded-2xl border border-slate-200 bg-slate-900 text-white shadow-sm flex flex-col gap-4 text-left relative overflow-hidden">
          <span className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-slate-850 blur-3xl"></span>
          
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-800 pb-2 flex items-center gap-2 relative z-10">
            <Calculator className="w-4 h-4 text-emerald-500" />
            Basic Instant Engine
          </h3>

          <div className="flex flex-col gap-2 bg-slate-950/70 p-3.5 rounded-xl border border-slate-850 relative z-10">
            <div className="text-right text-slate-400 font-mono text-xs tracking-wide h-4 overflow-hidden select-all">{calcInput || "0"}</div>
            <div className="text-right text-emerald-400 font-mono text-2xl font-black h-8 leading-none mt-1">{calcResult || "0"}</div>
          </div>

          {/* Calculator Grid */}
          <div className="grid grid-cols-4 gap-2 relative z-10">
            {["C", "(", ")", "/", "7", "8", "9", "*", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "="].map(char => {
              const isOperator = ["/", "*", "-", "+", "="].includes(char);
              const isClear = char === "C";
              
              return (
                <button
                  key={char}
                  onClick={() => handleCalcBtn(char)}
                  className={`py-3 rounded-xl font-mono text-sm font-extrabold cursor-pointer transition active:scale-95 flex items-center justify-center ${char === "=" ? "col-span-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950" : isOperator ? "bg-slate-800 hover:bg-slate-750 text-emerald-400" : isClear ? "bg-red-500/20 hover:bg-red-500/30 text-red-400" : "bg-slate-850 hover:bg-slate-800 text-slate-300"}`}
                >
                  {char}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Info Warning Banner */}
      <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-start gap-2.5 text-slate-500 text-xs">
        <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Usage Warning:</strong> Estimatables computed above are for initial budgeting guides only. Dynamic interest yields, dealer charges, jewelry making spreads, and local GST rates will vary.
        </p>
      </div>

    </div>
  );
}
