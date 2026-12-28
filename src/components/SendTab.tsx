import { useState, useMemo } from "react";
import { ArrowLeft, SlidersHorizontal, ArrowRight, Check, Send, Sparkles, Building2, Wallet, Zap, ShieldCheck } from "lucide-react";

interface ProviderData {
  id: string;
  name: string;
  type: "bank" | "wallet";
  rate: number;
  fee: number;
  updated: string;
  isBest?: boolean;
  logoBg: string;
  logoText: string;
}

const PROVIDERS: ProviderData[] = [
  {
    id: "d360",
    name: "D360 Bank",
    type: "bank",
    rate: 25.25,
    fee: 0.0,
    updated: "Updated 1h ago",
    isBest: true,
    logoBg: "bg-red-500",
    logoText: "D360"
  },
  {
    id: "enjaz",
    name: "Enjaz Bank",
    type: "bank",
    rate: 25.22,
    fee: 0.0,
    updated: "Updated 1h ago",
    logoBg: "bg-orange-500",
    logoText: "Enjaz"
  },
  {
    id: "quickpay",
    name: "QuickPay",
    type: "bank",
    rate: 25.20,
    fee: 0.0,
    updated: "Updated 1h ago",
    logoBg: "bg-emerald-600",
    logoText: "QP"
  },
  {
    id: "barq",
    name: "barq App",
    type: "wallet",
    rate: 25.18,
    fee: 0.0,
    updated: "Updated 1h ago",
    logoBg: "bg-black",
    logoText: "✦"
  },
  {
    id: "wu",
    name: "Western Union",
    type: "wallet",
    rate: 25.12,
    fee: 0.0,
    updated: "Updated 1h ago",
    logoBg: "bg-yellow-400 text-black",
    logoText: "WU"
  },
  {
    id: "binyalla",
    name: "Bin yalla Exchange",
    type: "bank",
    rate: 25.21,
    fee: 5.0,
    updated: "Updated 1h ago",
    logoBg: "bg-blue-600",
    logoText: "BY"
  },
  {
    id: "urpay",
    name: "UrPay",
    type: "wallet",
    rate: 25.10,
    fee: 17.25,
    updated: "Updated 1h ago",
    logoBg: "bg-blue-500",
    logoText: "ur"
  },
  {
    id: "tiqmo",
    name: "Tiqmo",
    type: "wallet",
    rate: 25.15,
    fee: 0.0,
    updated: "Updated 1h ago",
    logoBg: "bg-cyan-500",
    logoText: "Tq"
  },
  {
    id: "mobilypay",
    name: "Mobily Pay",
    type: "wallet",
    rate: 25.15,
    fee: 0.0,
    updated: "Updated 1h ago",
    logoBg: "bg-teal-500",
    logoText: "Mo"
  },
  {
    id: "friendipay",
    name: "FriendiPay",
    type: "wallet",
    rate: 24.99,
    fee: 11.5,
    updated: "Updated 1h ago",
    logoBg: "bg-cyan-600",
    logoText: "FP"
  },
  {
    id: "stc",
    name: "Stc Bank",
    type: "wallet",
    rate: 25.19,
    fee: 0.0,
    updated: "Updated 1h ago",
    logoBg: "bg-purple-700",
    logoText: "stc"
  },
  {
    id: "alinma",
    name: "Alinma pay",
    type: "bank",
    rate: 25.20,
    fee: 11.2,
    updated: "Updated 1h ago",
    logoBg: "bg-blue-900",
    logoText: "AP"
  },
  {
    id: "alrajhi",
    name: "Al Rajhi Bank",
    type: "bank",
    rate: 25.16,
    fee: 10.0,
    updated: "Updated 1h ago",
    logoBg: "bg-blue-700",
    logoText: "ARB"
  }
];

export default function SendTab() {
  const [activeCurrencyMode, setActiveCurrencyMode] = useState<"SAR" | "INR">("SAR");
  const [inputAmount, setInputAmount] = useState("1000");
  const [filterType, setFilterType] = useState<"all" | "wallets" | "banks">("all");
  
  // Navigation sub-views
  const [viewMode, setViewMode] = useState<"list" | "detail" | "compare">("list");
  const [selectedProvider, setSelectedProvider] = useState<ProviderData | null>(null);

  // Multi-select for "Compare Banks" mode
  const [selectedBankIds, setSelectedBankIds] = useState<string[]>(["barq", "stc", "friendipay"]);
  const [compareAmount, setCompareAmount] = useState("1000");

  // Send transfer simulation modal
  const [showTransferSuccessModal, setShowTransferSuccessModal] = useState(false);
  const [transferSuccessDetails, setTransferSuccessDetails] = useState<{ provider: string; amount: string; received: string } | null>(null);

  // Filtered providers list
  const filteredProviders = useMemo(() => {
    return PROVIDERS.filter((p) => {
      if (filterType === "wallets") return p.type === "wallet";
      if (filterType === "banks") return p.type === "bank";
      return true;
    });
  }, [filterType]);

  // Dynamic calculations for each provider
  const calculateTransfer = (provider: ProviderData, rawAmount: string, mode: "SAR" | "INR") => {
    const amountNum = parseFloat(rawAmount) || 0;
    if (amountNum <= 0) {
      return {
        youSendSar: "--",
        feeSar: provider.fee > 0 ? `${provider.fee.toFixed(2)} SAR` : "0.00 SAR (Free)",
        amountConvertedSar: "--",
        rateText: `1 SAR = ${provider.rate.toFixed(4)} INR`,
        recipientGetsInr: "--"
      };
    }

    if (mode === "SAR") {
      const youSend = amountNum;
      const fee = provider.fee;
      const convertedSar = Math.max(0, youSend - fee);
      const recipientInr = convertedSar * provider.rate;

      return {
        youSendSar: `${youSend.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} SAR`,
        feeSar: fee > 0 ? `${fee.toFixed(2)} SAR` : "0.00 SAR (Free)",
        amountConvertedSar: `${convertedSar.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} SAR`,
        rateText: `1 SAR = ${provider.rate.toFixed(4)} INR`,
        recipientGetsInr: `${recipientInr.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} INR`
      };
    } else {
      // User entered target INR
      const targetInr = amountNum;
      const convertedSar = targetInr / provider.rate;
      const fee = provider.fee;
      const youSend = convertedSar + fee;

      return {
        youSendSar: `${youSend.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} SAR`,
        feeSar: fee > 0 ? `${fee.toFixed(2)} SAR` : "0.00 SAR (Free)",
        amountConvertedSar: `${convertedSar.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} SAR`,
        rateText: `1 SAR = ${provider.rate.toFixed(4)} INR`,
        recipientGetsInr: `${targetInr.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} INR`
      };
    }
  };

  // Savings calculation for compare mode
  const compareSavings = useMemo(() => {
    const amt = parseFloat(compareAmount) || 1000;
    const stcProvider = PROVIDERS.find(p => p.id === "stc") || PROVIDERS[0];
    const friendiProvider = PROVIDERS.find(p => p.id === "friendipay") || PROVIDERS[1];

    const stcGets = (amt - stcProvider.fee) * stcProvider.rate;
    const friendiGets = (amt - friendiProvider.fee) * friendiProvider.rate;
    const diff = Math.max(0, stcGets - friendiGets);

    return {
      diff: diff.toFixed(2),
      better: "Stc Bank",
      worse: "FriendiPay",
      amount: amt
    };
  }, [compareAmount]);

  const handleSendClick = (provider: ProviderData) => {
    const calc = calculateTransfer(provider, inputAmount, activeCurrencyMode);
    setTransferSuccessDetails({
      provider: provider.name,
      amount: calc.youSendSar,
      received: calc.recipientGetsInr
    });
    setShowTransferSuccessModal(true);
  };

  // ----------------------------------------------------
  // SUB-VIEW 1: SINGLE BANK DETAIL VIEW (video 00:10 - 00:16)
  // ----------------------------------------------------
  if (viewMode === "detail" && selectedProvider) {
    const calc = calculateTransfer(selectedProvider, inputAmount, activeCurrencyMode);

    return (
      <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <button
            onClick={() => setViewMode("list")}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-black text-slate-900">{selectedProvider.name}</h2>
        </div>

        {/* Currency Switcher Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              setActiveCurrencyMode("SAR");
              if (inputAmount === "35000") setInputAmount("1000");
            }}
            className={`py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 border transition cursor-pointer ${
              activeCurrencyMode === "SAR"
                ? "bg-[#037A68] text-white border-[#037A68] shadow-md shadow-emerald-700/20"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            {activeCurrencyMode === "SAR" && <span>✓</span>}
            <span>SAR</span>
          </button>
          <button
            onClick={() => {
              setActiveCurrencyMode("INR");
              if (inputAmount === "1000") setInputAmount("35000");
            }}
            className={`py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 border transition cursor-pointer ${
              activeCurrencyMode === "INR"
                ? "bg-[#037A68] text-white border-[#037A68] shadow-md shadow-emerald-700/20"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            {activeCurrencyMode === "INR" && <span>✓</span>}
            <span>INR</span>
          </button>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-2xl border-2 border-[#037A68] bg-white">
            <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              {activeCurrencyMode === "SAR" ? "Send Amount (SAR)" : "Target Amount (INR)"}
            </label>
            <input
              type="number"
              value={inputAmount}
              onChange={(e) => setInputAmount(e.target.value)}
              className="w-full text-2xl font-black text-slate-900 bg-transparent focus:outline-none"
              placeholder="0"
            />
          </div>
          <div className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">
              {activeCurrencyMode === "SAR" ? "Est. Recipient Gets" : "Est. Total You Send"}
            </span>
            <span className="text-xl font-black text-emerald-800 truncate">
              {activeCurrencyMode === "SAR" ? calc.recipientGetsInr : calc.youSendSar}
            </span>
          </div>
        </div>

        {/* Provider Details Breakdown Card */}
        <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${selectedProvider.logoBg} flex items-center justify-center text-white font-black text-sm`}>
                {selectedProvider.logoText}
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">{selectedProvider.name}</h3>
                <p className="text-[11px] text-slate-400">{selectedProvider.updated}</p>
              </div>
            </div>
            <span className="text-xs font-black text-slate-800">
              1 SAR = {selectedProvider.rate.toFixed(2)} INR
            </span>
          </div>

          <div className="space-y-2.5 border-t border-slate-100 pt-3 text-xs">
            <div className="flex justify-between items-center text-slate-600">
              <span>You send</span>
              <span className="font-mono font-bold text-slate-900">{calc.youSendSar}</span>
            </div>
            <div className="flex justify-between items-center text-slate-600">
              <span>Fee</span>
              <span className="font-mono font-bold text-emerald-700">{calc.feeSar}</span>
            </div>
            <div className="flex justify-between items-center text-slate-600">
              <span>Amount converted</span>
              <span className="font-mono font-bold text-slate-900">{calc.amountConvertedSar}</span>
            </div>
            <div className="flex justify-between items-center text-slate-600">
              <span>Rate</span>
              <span className="font-mono font-bold text-slate-900">{calc.rateText}</span>
            </div>
            <div className="flex justify-between items-center text-slate-800 pt-2 border-t border-slate-100">
              <span className="font-bold">Recipient gets</span>
              <span className="font-mono text-base font-black text-[#037A68]">{calc.recipientGetsInr}</span>
            </div>
          </div>

          {/* Action Send Button */}
          <button
            onClick={() => handleSendClick(selectedProvider)}
            className="w-full py-3.5 rounded-2xl bg-[#037A68] hover:bg-[#026656] text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20 active:scale-98 transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Send via {selectedProvider.name}
          </button>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // SUB-VIEW 2: "COMPARE BANKS" MULTI-SELECT (video 00:24 - 00:41)
  // ----------------------------------------------------
  if (viewMode === "compare") {
    const toggleBank = (id: string) => {
      setSelectedBankIds((prev) =>
        prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
      );
    };

    const selectedList = PROVIDERS.filter((p) => selectedBankIds.includes(p.id));

    return (
      <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <button
            onClick={() => setViewMode("list")}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-black text-slate-900">Compare Banks</h2>
        </div>

        {/* Bank Chips Grid (matches video 00:24 - 00:32) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {PROVIDERS.map((p) => {
            const isSelected = selectedBankIds.includes(p.id);
            return (
              <button
                key={p.id}
                onClick={() => toggleBank(p.id)}
                className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                  isSelected
                    ? "bg-slate-100 border-[#037A68] text-[#037A68] shadow-sm font-black"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {isSelected && <Check className="w-3.5 h-3.5 text-[#037A68] shrink-0" />}
                <span className="truncate">{p.name}</span>
              </button>
            );
          })}
        </div>

        {/* Transfer Amount Card (matches video 00:33) */}
        <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-800">Transfer amount</span>
            <div className="flex rounded-lg border border-slate-200 p-0.5 text-[10px] font-bold bg-slate-50">
              <span className="px-2 py-0.5 rounded bg-blue-600 text-white">SAR</span>
              <span className="px-2 py-0.5 text-slate-500">INR</span>
            </div>
          </div>

          <div className="flex items-center gap-2 border border-slate-200 rounded-xl p-2.5 bg-slate-50">
            <span className="text-xs font-bold text-slate-500">SAR ⇄</span>
            <input
              type="number"
              value={compareAmount}
              onChange={(e) => setCompareAmount(e.target.value)}
              placeholder="Enter SAR (e.g. 1000)"
              className="w-full bg-transparent text-slate-900 font-black text-sm focus:outline-none"
            />
          </div>

          {/* Quick Amount Pills */}
          <div className="flex items-center justify-between gap-2">
            {["500", "1000", "2000", "5000"].map((amt) => (
              <button
                key={amt}
                onClick={() => setCompareAmount(amt)}
                className={`flex-1 py-1.5 rounded-lg border text-[11px] font-bold transition cursor-pointer ${
                  compareAmount === amt
                    ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                    : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {amt}
              </button>
            ))}
          </div>
        </div>

        {/* "You Save" Banner (matches video 00:34) */}
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-xl">🛍️</span>
            <div>
              <span className="text-[11px] font-bold uppercase text-emerald-800 tracking-wider block">
                You Save
              </span>
              <span className="text-xl font-black text-emerald-900">
                {compareSavings.diff} INR
              </span>
            </div>
          </div>
          <p className="text-[11px] text-emerald-700 mt-1">
            By choosing {compareSavings.better} instead of {compareSavings.worse} for SAR{" "}
            {compareSavings.amount.toLocaleString()} transfer
          </p>
        </div>

        {/* Comparison List Cards */}
        <div className="space-y-3">
          {selectedList.map((p) => {
            const calc = calculateTransfer(p, compareAmount, "SAR");
            return (
              <div
                key={p.id}
                className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-lg ${p.logoBg} flex items-center justify-center text-white text-xs font-black`}>
                      {p.logoText}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-800 text-xs">{p.name}</h4>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {p.type === "wallet" ? "Digital Wallet / App" : "Bank Transfer"}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-slate-900">{p.rate.toFixed(2)}</span>
                    <span className="block text-[10px] font-bold text-emerald-600">
                      {p.fee === 0 ? "Free" : `${p.fee} SAR Fee`}
                    </span>
                  </div>
                </div>

                <div className="space-y-1 text-[11px] border-t border-slate-100 pt-2 text-slate-600">
                  <div className="flex justify-between">
                    <span>You send</span>
                    <span className="font-mono font-bold text-slate-800">{calc.youSendSar}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fee</span>
                    <span className="font-mono font-bold text-emerald-600">{calc.feeSar}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Recipient gets</span>
                    <span className="font-mono font-extrabold text-emerald-800">{calc.recipientGetsInr}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleSendClick(p)}
                  className="w-full py-2.5 rounded-xl bg-[#037A68] hover:bg-[#026656] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // PRIMARY VIEW: COMPARE RATES LIST (matches video 00:06 - 00:09, 01:23 - 01:36)
  // ----------------------------------------------------
  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left">
      {/* Title & Compare Mode Switcher */}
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
            <h1 className="text-xl font-black text-slate-900 tracking-tight leading-none">Compare rates</h1>
            <span className="text-[10px] font-semibold text-slate-400">Global Wise Remittance Radar</span>
          </div>
        </div>
        <button
          id="toggle-compare-banks-btn"
          onClick={() => setViewMode("compare")}
          aria-label="Compare Banks"
          className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
        >
          <SlidersHorizontal className="w-5 h-5 text-[#037A68]" />
        </button>
      </div>

      {/* Top Currency Toggle & Input (matches video 00:06 & 01:26) */}
      <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
        {/* Toggle Buttons: SAR vs INR */}
        <div className="grid grid-cols-2 gap-3">
          <button
            id="currency-toggle-sar-btn"
            onClick={() => {
              setActiveCurrencyMode("SAR");
              if (inputAmount === "35000") setInputAmount("1000");
            }}
            className={`py-2.5 rounded-2xl font-black text-sm flex items-center justify-center gap-1.5 border transition cursor-pointer ${
              activeCurrencyMode === "SAR"
                ? "bg-[#037A68] text-white border-[#037A68] shadow-sm"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            {activeCurrencyMode === "SAR" && <span>✓</span>}
            <span>SAR</span>
          </button>
          <button
            id="currency-toggle-inr-btn"
            onClick={() => {
              setActiveCurrencyMode("INR");
              if (inputAmount === "1000") setInputAmount("35000");
            }}
            className={`py-2.5 rounded-2xl font-black text-sm flex items-center justify-center gap-1.5 border transition cursor-pointer ${
              activeCurrencyMode === "INR"
                ? "bg-[#037A68] text-white border-[#037A68] shadow-sm"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            {activeCurrencyMode === "INR" && <span>✓</span>}
            <span>INR</span>
          </button>
        </div>

        {/* Amount Input Row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-2xl border-2 border-[#037A68] bg-white">
            <input
              type="number"
              value={inputAmount}
              onChange={(e) => setInputAmount(e.target.value)}
              className="w-full text-xl font-black text-slate-900 bg-transparent focus:outline-none"
              placeholder="0"
            />
          </div>
          <div className="p-3 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400 text-sm font-semibold">
            {activeCurrencyMode === "SAR" ? "Target INR" : "Source SAR"}
          </div>
        </div>
      </div>

      {/* Quick Filter Chips (matches video 00:07) */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilterType("all")}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
            filterType === "all"
              ? "bg-[#037A68] text-white shadow-sm"
              : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>All</span>
        </button>
        <button
          onClick={() => setFilterType("wallets")}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
            filterType === "wallets"
              ? "bg-[#037A68] text-white shadow-sm"
              : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Wallet className="w-3.5 h-3.5" />
          <span>Wallets</span>
        </button>
        <button
          onClick={() => setFilterType("banks")}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
            filterType === "banks"
              ? "bg-[#037A68] text-white shadow-sm"
              : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Banks</span>
        </button>
      </div>

      {/* Benchmark Metric Bar (matches video 00:07) */}
      <div className="grid grid-cols-3 gap-2 py-1 text-center">
        <div className="rounded-2xl bg-white border border-slate-200 p-2.5 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 block">Best</span>
          <span className="text-base font-black text-emerald-700">25.25</span>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-2.5 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 block">Avg</span>
          <span className="text-base font-black text-slate-800">25.15</span>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-2.5 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 block">Spread</span>
          <span className="text-base font-black text-slate-800">0.26</span>
        </div>
      </div>

      {/* Remittance Cards List (matches video 00:07 - 00:09 and 01:31 - 01:36) */}
      <div className="flex flex-col gap-3.5">
        {filteredProviders.map((provider) => {
          const calc = calculateTransfer(provider, inputAmount, activeCurrencyMode);

          return (
            <div
              key={provider.id}
              className="rounded-3xl bg-white border border-slate-200/90 p-4 shadow-sm space-y-3 hover:border-emerald-500 transition cursor-pointer"
              onClick={() => {
                setSelectedProvider(provider);
                setViewMode("detail");
              }}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl ${provider.logoBg} flex items-center justify-center text-white text-xs font-black shadow-sm`}>
                    {provider.logoText}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-extrabold text-slate-900 text-sm">{provider.name}</h3>
                      {provider.isBest && (
                        <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                          BEST
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-400">{provider.updated}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-extrabold text-slate-900">
                    1 SAR = {provider.rate.toFixed(2)} INR
                  </span>
                </div>
              </div>

              {/* Data Rows */}
              <div className="space-y-1.5 text-xs border-t border-slate-100 pt-2.5 text-slate-600">
                <div className="flex justify-between">
                  <span>You send</span>
                  <span className="font-mono font-bold text-slate-800">{calc.youSendSar}</span>
                </div>
                <div className="flex justify-between">
                  <span>Fee</span>
                  <span className="font-mono font-bold text-emerald-600">{calc.feeSar}</span>
                </div>
                <div className="flex justify-between">
                  <span>Amount converted</span>
                  <span className="font-mono font-bold text-slate-800">{calc.amountConvertedSar}</span>
                </div>
                <div className="flex justify-between">
                  <span>Rate</span>
                  <span className="font-mono font-bold text-slate-800">{calc.rateText}</span>
                </div>
                <div className="flex justify-between items-center text-slate-900 pt-1 border-t border-slate-50">
                  <span className="font-bold">Recipient gets</span>
                  <span className="font-mono text-base font-black text-slate-900">{calc.recipientGetsInr}</span>
                </div>
              </div>

              {/* Full Width Send Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSendClick(provider);
                }}
                className="w-full py-2.5 rounded-xl bg-[#037A68] hover:bg-[#026656] text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-98 transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Send
              </button>
            </div>
          );
        })}
      </div>

      {/* TRANSFER CONFIRMATION MODAL */}
      {showTransferSuccessModal && transferSuccessDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 text-center space-y-4">
            <div className="relative w-16 h-16 mx-auto">
              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-md p-1">
                <img 
                  src="/logo.png" 
                  alt="Global Wise" 
                  className="w-full h-full object-contain" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center shadow">
                ✓
              </span>
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900">Transfer Initiated</h3>
              <p className="text-xs text-slate-500 mt-1">
                Your transfer via <span className="font-bold text-slate-800">{transferSuccessDetails.provider}</span> is ready to process.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-slate-500">Sending Amount:</span>
                <span className="font-bold text-slate-800">{transferSuccessDetails.amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Beneficiary Receives:</span>
                <span className="font-bold text-emerald-700">{transferSuccessDetails.received}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery Speed:</span>
                <span className="font-bold text-slate-800">Instant / Within 30 Mins</span>
              </div>
            </div>

            <button
              onClick={() => setShowTransferSuccessModal(false)}
              className="w-full py-3 rounded-2xl bg-[#037A68] hover:bg-[#026656] text-white font-black text-sm shadow-md transition"
            >
              Done / Return
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
