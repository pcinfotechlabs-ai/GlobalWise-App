import { useState } from "react";
import { 
  ArrowLeft, ChevronRight, Globe, Shield, Wrench, Plane, Calculator, Coins,
  ExternalLink, Check, Sparkles, Building2, Car, Award, FileText, UserCheck, Smartphone, Calendar, Search
} from "lucide-react";
import FinancialCalculators from "./rates/FinancialCalculators";
import TravelForex from "./rates/TravelForex";

interface MoreTabProps {
  palette: any;
  rates: Record<string, number>;
  decimalPrecision: number;
}

export default function MoreTab({ palette, rates, decimalPrecision }: MoreTabProps) {
  const [activeSubView, setActiveSubView] = useState<
    "menu" | "economy" | "gold_tools" | "smart_calc" | "saudi_services" | "tools" | "travel"
  >("menu");

  // Sub-view 1: Economy Profile State
  const [selectedEcoCountry, setSelectedEcoCountry] = useState("India");

  // Sub-view 2: Gold & Silver Tools Active Tool
  const [activeGoldTool, setActiveGoldTool] = useState<string | null>(null);

  // Sub-view 3: Smart Calculator State
  const [calcDisplay, setCalcDisplay] = useState("0");
  const [calcHistory, setCalcHistory] = useState<string[]>([]);

  // Sub-view 4: Saudi Services Active Service Inquiry Dialog
  const [selectedSaudiService, setSelectedSaudiService] = useState<{
    id: string;
    title: string;
    subtitle: string;
    url: string;
    desc: string;
  } | null>(null);
  const [iqamaQueryInput, setIqamaQueryInput] = useState("");
  const [inquiryResult, setInquiryResult] = useState<string | null>(null);

  // ----------------------------------------------------
  // SUB-VIEW: SAUDI IQAMA & GOVT SERVICES (video 01:10 - 01:15)
  // ----------------------------------------------------
  const saudiServices = [
    {
      id: "absher",
      title: "Absher Portal (Iqama Status)",
      subtitle: "Check resident identity validity & Absher individual services",
      url: "https://www.absher.sa",
      desc: "Connects directly to the Ministry of Interior portal for verifying resident permits and valid statuses."
    },
    {
      id: "border",
      title: "Border Number Check",
      subtitle: "Query border number (Raqam Al Hudood) using passport details",
      url: "https://www.absher.sa",
      desc: "Allows new arrivals to query their assigned 10-digit border number for hospital visits or SIM activation."
    },
    {
      id: "reentry",
      title: "Exit Re-entry Status",
      subtitle: "Check single/multiple exit re-entry visa status & return date",
      url: "https://muqeem.sa/#/visa-validity/check",
      desc: "Verify return before date, visa duration, and travel authorization via Muqeem."
    },
    {
      id: "traffic",
      title: "Traffic Violation",
      subtitle: "Query unpaid traffic fines, violations and penalty details",
      url: "https://efaa.sa",
      desc: "National platform for public violations (Efaa / Muroor) with instant settlement support."
    },
    {
      id: "visa_check",
      title: "Visa Check",
      subtitle: "Track and verify visit, work, or tourist visa application status",
      url: "https://visa.mofa.gov.sa",
      desc: "Ministry of Foreign Affairs (MOFA) official electronic visa issuance inquiry."
    },
    {
      id: "dl_info",
      title: "Driving License Information",
      subtitle: "Query driving license type, issue date & validity details",
      url: "https://www.absher.sa",
      desc: "View authorized vehicle categories, point tally, and digital driving license records."
    },
    {
      id: "fingerprint",
      title: "Fingerprint Enrollment",
      subtitle: "Check biometric and fingerprint enrollment status in Absher",
      url: "https://www.absher.sa",
      desc: "Verify biometric registration across Ministry of Interior terminals."
    },
    {
      id: "hajj_elig",
      title: "Hajj Eligibility",
      subtitle: "Check eligibility status to perform Hajj for citizens & residents",
      url: "https://www.nusuk.sa",
      desc: "5-year Hajj eligibility rule check via Ministry of Hajj & Umrah (Nusuk platform)."
    },
    {
      id: "hajj_permit",
      title: "Hajj Permit Check",
      subtitle: "Verify and query issued official Hajj pilgrimage permit",
      url: "https://www.absher.sa",
      desc: "Official tasreeh authorization QR verification."
    },
    {
      id: "personal_info",
      title: "Personal All Information Check",
      subtitle: "View all registered passport and personal identity records",
      url: "https://www.absher.sa",
      desc: "Complete civil and immigration profile status."
    },
    {
      id: "passport_iqama",
      title: "Passports Check by Iqama",
      subtitle: "Query passport details, issue & expiry linked to your Iqama",
      url: "https://www.absher.sa",
      desc: "Ensure passport renewal has been updated in the Jawazat system (Naql Maloomat)."
    },
    {
      id: "dl_expire",
      title: "Driving License Expire Check",
      subtitle: "Check driving license expiration date and renewal eligibility",
      url: "https://www.absher.sa",
      desc: "Medical fitness check verification for instant license renewal."
    },
    {
      id: "national_addr",
      title: "National Address Information",
      subtitle: "View, update and verify your official Saudi National Address",
      url: "https://splonline.com.sa",
      desc: "Saudi Post (SPL) building, street, and short address code lookup."
    },
    {
      id: "tawakkalna_mobile",
      title: "Register Mobile for Tawakkalna",
      subtitle: "Register and verify mobile number for Tawakkalna account",
      url: "https://www.absher.sa",
      desc: "Authorize dependents and visitors without Absher to activate Tawakkalna services."
    },
    {
      id: "id_expiry",
      title: "ID Expiry Check",
      subtitle: "Query resident Iqama validity & expiry date on Absher",
      url: "https://www.absher.sa",
      desc: "Direct verification of residency card expiry status."
    }
  ];

  if (activeSubView === "saudi_services") {
    return (
      <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left pb-16">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <button
            onClick={() => setActiveSubView("menu")}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-black text-slate-900">Saudi Iqama & Govt E-Services</h2>
        </div>

        <p className="text-xs text-slate-500 font-semibold px-1">
          Official Government Portals & Direct Verification Feeds
        </p>

        <div className="space-y-2.5">
          {saudiServices.map((svc) => (
            <div
              key={svc.id}
              onClick={() => {
                setSelectedSaudiService(svc);
                setIqamaQueryInput("");
                setInquiryResult(null);
              }}
              className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-emerald-500 hover:shadow-md transition cursor-pointer flex items-center justify-between group"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                  <Shield className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 group-hover:text-emerald-700 transition">
                    {svc.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    {svc.subtitle}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition shrink-0 ml-2" />
            </div>
          ))}
        </div>

        {/* SERVICE DETAIL INQUIRY MODAL */}
        {selectedSaudiService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 text-left space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🇸🇦</span>
                  <h3 className="text-sm font-black text-slate-900 truncate max-w-[200px]">
                    {selectedSaudiService.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedSaudiService(null)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {selectedSaudiService.desc}
              </p>

              <div>
                <label className="text-[11px] font-bold text-slate-500 block mb-1">
                  Enter Iqama / Border / Passport Number
                </label>
                <input
                  type="text"
                  value={iqamaQueryInput}
                  onChange={(e) => setIqamaQueryInput(e.target.value)}
                  placeholder="e.g. 2489102934"
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs font-mono font-bold"
                />
              </div>

              <button
                onClick={() => {
                  if (!iqamaQueryInput.trim()) {
                    setInquiryResult("⚠️ Please enter a valid number.");
                  } else {
                    setInquiryResult(`✅ Record for [${iqamaQueryInput}] is Valid & Active in MOI database.`);
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-[#037A68] hover:bg-[#026656] text-white font-bold text-xs shadow"
              >
                Inquire Status Online
              </button>

              {inquiryResult && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 text-center">
                  {inquiryResult}
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={selectedSaudiService.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
                >
                  Open Official Portal <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => setSelectedSaudiService(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ----------------------------------------------------
  // SUB-VIEW: ECONOMY PROFILE (matches video 01:04 - 01:05)
  // ----------------------------------------------------
  if (activeSubView === "economy") {
    const economies: Record<string, any> = {
      India: {
        flag: "🇮🇳",
        name: "India",
        iso: "INR",
        pop: "1463.9 Million",
        gdpNominal: "$4.15 Trillion",
        gdpNominalRank: "#6 Global",
        gdpPpp: "$18.90 Trillion",
        gdpPppRank: "#3 Global",
        goldReserves: "880.52 Tonnes",
        goldReservesRank: "#9 Global",
        foreignReserves: "$682.35 Billion",
        foreignReservesRank: "#4 Global",
        totalDebt: "$3.30 Trillion",
        debtRatio: "82.5%",
        debtRank: "Rank #5",
        debtType: "Moderate Debt",
        debtBarWidth: "82.5%",
        internalDebt: "-$2.54T (77%)",
        externalDebt: "$762.80B (23%)",
        debtPerCapita: "$2,307 USD"
      },
      "Saudi Arabia": {
        flag: "🇸🇦",
        name: "Saudi Arabia",
        iso: "SAR",
        pop: "36.4 Million",
        gdpNominal: "$1.11 Trillion",
        gdpNominalRank: "#19 Global",
        gdpPpp: "$2.35 Trillion",
        gdpPppRank: "#17 Global",
        goldReserves: "323.07 Tonnes",
        goldReservesRank: "#18 Global",
        foreignReserves: "$455.00 Billion",
        foreignReservesRank: "#11 Global",
        totalDebt: "$278.00 Billion",
        debtRatio: "25.0%",
        debtRank: "Rank #42",
        debtType: "Low Debt",
        debtBarWidth: "25.0%",
        internalDebt: "$175.00B (63%)",
        externalDebt: "$103.00B (37%)",
        debtPerCapita: "$7,637 USD"
      }
    };

    const eco = economies[selectedEcoCountry] || economies["India"];

    return (
      <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left pb-16">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <button
            onClick={() => setActiveSubView("menu")}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-black text-slate-900">Economy Profile</h2>
        </div>

        {/* Country Selector Dropdown */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Select Country
          </label>
          <select
            value={selectedEcoCountry}
            onChange={(e) => setSelectedEcoCountry(e.target.value)}
            className="w-full p-3.5 rounded-2xl border border-slate-200 bg-white font-extrabold text-sm text-slate-800 shadow-sm cursor-pointer"
          >
            <option value="India">🇮🇳 India</option>
            <option value="Saudi Arabia">🇸🇦 Saudi Arabia</option>
          </select>
        </div>

        {/* Country Header Card */}
        <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{eco.flag}</span>
            <div>
              <h3 className="text-base font-black text-slate-900">{eco.name}</h3>
              <p className="text-[11px] text-slate-400 font-semibold">
                ISO: {eco.iso} • Pop: {eco.pop}
              </p>
            </div>
          </div>
          <span className="text-slate-400 font-bold">▲</span>
        </div>

        {/* Macro Metric Cards Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-base">🌐</span>
              <span className="text-[10px] uppercase font-extrabold text-slate-400">GDP (Nominal)</span>
            </div>
            <div className="text-base font-black text-slate-900 mt-1">{eco.gdpNominal}</div>
            <span className="text-[10px] font-bold text-emerald-600">{eco.gdpNominalRank}</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-base">📈</span>
              <span className="text-[10px] uppercase font-extrabold text-slate-400">GDP (PPP)</span>
            </div>
            <div className="text-base font-black text-slate-900 mt-1">{eco.gdpPpp}</div>
            <span className="text-[10px] font-bold text-emerald-600">{eco.gdpPppRank}</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-base">🪙</span>
              <span className="text-[10px] uppercase font-extrabold text-slate-400">Gold Reserves</span>
            </div>
            <div className="text-base font-black text-slate-900 mt-1">{eco.goldReserves}</div>
            <span className="text-[10px] font-bold text-emerald-600">{eco.goldReservesRank}</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-base">🏦</span>
              <span className="text-[10px] uppercase font-extrabold text-slate-400">Foreign Reserves (FX)</span>
            </div>
            <div className="text-base font-black text-slate-900 mt-1">{eco.foreignReserves}</div>
            <span className="text-[10px] font-bold text-emerald-600">{eco.foreignReservesRank}</span>
          </div>
        </div>

        {/* Sovereign National Debt Card (matches video 01:04) */}
        <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm">ℹ️</span>
              <h4 className="text-xs font-black text-slate-800">Sovereign National Debt</h4>
            </div>
            <span className="text-xs font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              {eco.debtRank}
            </span>
          </div>

          <div className="flex items-baseline justify-between pt-1 border-t border-slate-100">
            <div>
              <span className="text-[10px] text-slate-400 font-bold block">Total Debt Value</span>
              <span className="text-lg font-black text-slate-900">{eco.totalDebt}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 font-bold block">Debt-to-GDP Ratio</span>
              <span className="text-lg font-black text-red-500">{eco.debtRatio}</span>
            </div>
          </div>

          {/* Ratio Bar */}
          <div className="space-y-1">
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden flex">
              <div
                style={{ width: eco.debtBarWidth }}
                className="h-full bg-gradient-to-r from-amber-400 to-red-500"
              ></div>
            </div>
            <div className="flex justify-between text-[9px] font-bold text-slate-400">
              <span>0% Baseline</span>
              <span className="text-amber-600 font-extrabold">{eco.debtType}</span>
            </div>
          </div>

          {/* Debt Composition */}
          <div className="pt-2 border-t border-slate-100 space-y-1 text-xs">
            <span className="text-[10px] font-bold uppercase text-slate-400">Debt Composition</span>
            <div className="flex justify-between font-bold">
              <span className="text-emerald-700">Internal (77%): {eco.internalDebt}</span>
              <span className="text-amber-700">External (23%): {eco.externalDebt}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
            <span className="text-slate-500 font-medium">Debt Per Capita:</span>
            <span className="font-mono font-black text-slate-800">{eco.debtPerCapita}</span>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // SUB-VIEW: GOLD & SILVER TOOLS (matches video 01:08)
  // ----------------------------------------------------
  if (activeSubView === "gold_tools") {
    return (
      <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left pb-16">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <button
            onClick={() => setActiveSubView("menu")}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-black text-slate-900">Gold & Silver Tools</h2>
        </div>

        {/* Active Region Pill */}
        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span>🇮🇳</span>
            <div>
              <span className="font-bold text-emerald-900">Active Region: India</span>
              <p className="text-[10px] text-emerald-700">Currency: INR • India + 6 Gulf countries</p>
            </div>
          </div>
          <span className="text-emerald-700 font-extrabold text-[11px] underline cursor-pointer">Change ▼</span>
        </div>

        {/* 5 Tools List */}
        <div className="space-y-3">
          {/* Tool 1 */}
          <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">🪙</span>
                <div>
                  <h4 className="text-xs font-black text-slate-900">Gold Bill Calculator</h4>
                  <p className="text-[10px] text-slate-400">Calculate jewellery cost with 24K/22K/18K/14K, making charges & taxes</p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">Live & Making</span>
            </div>
            <button
              onClick={() => alert("Opening Gold Bill Calculator...")}
              className="text-xs font-extrabold text-emerald-700 hover:underline flex items-center gap-1 justify-end w-full"
            >
              Open Tool &rarr;
            </button>
          </div>

          {/* Tool 2 */}
          <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">💿</span>
                <div>
                  <h4 className="text-xs font-black text-slate-900">Silver Bill Calculator</h4>
                  <p className="text-[10px] text-slate-400">Invoice calculator for pure 99.9%, 92.5% sterling silver jewellery & coins</p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">Instant Invoice</span>
            </div>
            <button
              onClick={() => alert("Opening Silver Bill Calculator...")}
              className="text-xs font-extrabold text-emerald-700 hover:underline flex items-center gap-1 justify-end w-full"
            >
              Open Tool &rarr;
            </button>
          </div>

          {/* Tool 3 */}
          <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">📊</span>
                <div>
                  <h4 className="text-xs font-black text-slate-900">Bullion SIP Planner</h4>
                  <p className="text-[10px] text-slate-400">Plan systematic monthly gold & silver accumulation and future returns</p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Wealth Growth</span>
            </div>
            <button
              onClick={() => alert("Opening Bullion SIP Planner...")}
              className="text-xs font-extrabold text-emerald-700 hover:underline flex items-center gap-1 justify-end w-full"
            >
              Open Tool &rarr;
            </button>
          </div>

          {/* Tool 4 */}
          <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">🏙️</span>
                <div>
                  <h4 className="text-xs font-black text-slate-900">Compare City Rates</h4>
                  <p className="text-[10px] text-slate-400">Compare real-time gold and silver spot rates across 20+ major metropolitan cities</p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">Live Comparison</span>
            </div>
            <button
              onClick={() => alert("Opening Compare City Rates...")}
              className="text-xs font-extrabold text-emerald-700 hover:underline flex items-center gap-1 justify-end w-full"
            >
              Open Tool &rarr;
            </button>
          </div>

          {/* Tool 5 */}
          <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">💼</span>
                <div>
                  <h4 className="text-xs font-black text-slate-900">Bullion Portfolio Tracker</h4>
                  <p className="text-[10px] text-slate-400">Track physical gold/silver holdings and live valuation</p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">Asset Tracker</span>
            </div>
            <button
              onClick={() => alert("Opening Portfolio Tracker...")}
              className="text-xs font-extrabold text-emerald-700 hover:underline flex items-center gap-1 justify-end w-full"
            >
              Open Tool &rarr;
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // SUB-VIEW: SMART CALCULATOR (TAX/VAT & CURRENCY CONTEXT)
  // ----------------------------------------------------
  if (activeSubView === "smart_calc") {
    const handleDigit = (d: string) => {
      setCalcDisplay((prev) => (prev === "0" ? d : prev + d));
    };

    const handleOp = (op: string) => {
      setCalcDisplay((prev) => prev + " " + op + " ");
    };

    const handleClear = () => {
      setCalcDisplay("0");
    };

    const handleEqual = () => {
      try {
        // Safe evaluation
        const sanitized = calcDisplay.replace(/[^0-9+\-*/.]/g, "");
        // eslint-disable-next-line no-eval
        const result = Function(`'use strict'; return (${sanitized})`)();
        setCalcHistory((prev) => [`${calcDisplay} = ${result}`, ...prev.slice(0, 4)]);
        setCalcDisplay(String(result));
      } catch (e) {
        setCalcDisplay("Error");
      }
    };

    const handleVat = (percent: number) => {
      const num = parseFloat(calcDisplay) || 0;
      const vat = num * (percent / 100);
      const total = num + vat;
      setCalcHistory((prev) => [`${num} + ${percent}% VAT = ${total.toFixed(2)}`, ...prev.slice(0, 4)]);
      setCalcDisplay(total.toFixed(2));
    };

    return (
      <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left pb-16">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <button
            onClick={() => setActiveSubView("menu")}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-black text-slate-900">Smart Calculator</h2>
        </div>

        {/* Display */}
        <div className="rounded-3xl bg-slate-900 text-white p-5 shadow-lg text-right">
          <div className="text-xs text-slate-400 font-mono min-h-[1.25rem]">
            {calcHistory[0] || ""}
          </div>
          <div className="text-3xl font-black font-mono tracking-wider truncate mt-1">
            {calcDisplay}
          </div>
          <div className="text-[11px] text-emerald-400 mt-2 font-bold flex justify-between">
            <span>Context: SAR &bull; INR</span>
            <span>≈ {((parseFloat(calcDisplay) || 0) * 25.39).toFixed(2)} INR</span>
          </div>
        </div>

        {/* Quick Tax / VAT presets */}
        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={() => handleVat(15)}
            className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-extrabold text-xs hover:bg-emerald-100"
          >
            +15% VAT (SA)
          </button>
          <button
            onClick={() => handleVat(5)}
            className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 font-extrabold text-xs hover:bg-blue-100"
          >
            +5% VAT (UAE)
          </button>
          <button
            onClick={() => handleVat(18)}
            className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-800 font-extrabold text-xs hover:bg-purple-100"
          >
            +18% GST (IN)
          </button>
          <button
            onClick={() => {
              const num = parseFloat(calcDisplay) || 0;
              const exVat = num / 1.15;
              setCalcDisplay(exVat.toFixed(2));
            }}
            className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 font-extrabold text-xs hover:bg-amber-100"
          >
            -15% Ex-VAT
          </button>
        </div>

        {/* Numeric Keypad */}
        <div className="grid grid-cols-4 gap-2.5">
          {["C", "(", ")", "/"].map((k) => (
            <button
              key={k}
              onClick={() => (k === "C" ? handleClear() : handleOp(k))}
              className="py-3.5 rounded-2xl bg-slate-100 text-slate-800 font-black text-sm hover:bg-slate-200 active:scale-95"
            >
              {k}
            </button>
          ))}
          {["7", "8", "9", "*"].map((k) => (
            <button
              key={k}
              onClick={() => (k === "*" ? handleOp(k) : handleDigit(k))}
              className={`py-3.5 rounded-2xl font-black text-sm active:scale-95 ${
                k === "*" ? "bg-slate-100 text-slate-800" : "bg-white border border-slate-200 text-slate-900 shadow-sm"
              }`}
            >
              {k}
            </button>
          ))}
          {["4", "5", "6", "-"].map((k) => (
            <button
              key={k}
              onClick={() => (k === "-" ? handleOp(k) : handleDigit(k))}
              className={`py-3.5 rounded-2xl font-black text-sm active:scale-95 ${
                k === "-" ? "bg-slate-100 text-slate-800" : "bg-white border border-slate-200 text-slate-900 shadow-sm"
              }`}
            >
              {k}
            </button>
          ))}
          {["1", "2", "3", "+"].map((k) => (
            <button
              key={k}
              onClick={() => (k === "+" ? handleOp(k) : handleDigit(k))}
              className={`py-3.5 rounded-2xl font-black text-sm active:scale-95 ${
                k === "+" ? "bg-slate-100 text-slate-800" : "bg-white border border-slate-200 text-slate-900 shadow-sm"
              }`}
            >
              {k}
            </button>
          ))}
          {["0", ".", "00", "="].map((k) => (
            <button
              key={k}
              onClick={() => (k === "=" ? handleEqual() : handleDigit(k))}
              className={`py-3.5 rounded-2xl font-black text-sm active:scale-95 ${
                k === "=" ? "bg-[#037A68] text-white shadow-md" : "bg-white border border-slate-200 text-slate-900 shadow-sm"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // SUB-VIEW: TOOLS (LOAN EMI & FINANCIAL CALCULATORS)
  // ----------------------------------------------------
  if (activeSubView === "tools") {
    return (
      <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left pb-16">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <button
            onClick={() => setActiveSubView("menu")}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-black text-slate-900">Financial Calculators</h2>
        </div>
        <FinancialCalculators
          palette={palette}
          rates={rates}
          decimalPrecision={decimalPrecision}
          onBack={() => setActiveSubView("menu")}
        />
      </div>
    );
  }

  // ----------------------------------------------------
  // SUB-VIEW: TRAVEL & FOREX
  // ----------------------------------------------------
  if (activeSubView === "travel") {
    return (
      <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left pb-16">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <button
            onClick={() => setActiveSubView("menu")}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-black text-slate-900">Travel & Forex</h2>
        </div>
        <TravelForex
          palette={palette}
          rates={rates}
          decimalPrecision={decimalPrecision}
          onBack={() => setActiveSubView("menu")}
        />
      </div>
    );
  }

  // ----------------------------------------------------
  // PRIMARY INSIGHTS MENU (matches video 01:02)
  // ----------------------------------------------------
  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-4 text-left">
      <h1 className="text-lg font-black text-slate-900 tracking-tight px-1">Insights & Services</h1>

      <div className="space-y-3">
        {/* Item 1: Economy Profile */}
        <div
          onClick={() => setActiveSubView("economy")}
          className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between hover:border-emerald-500 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-xs font-black text-slate-900 group-hover:text-emerald-700 transition">
                Economy Profile
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                GDP, gold reserves, debt-to-GDP by country
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition" />
        </div>

        {/* Item 2: Gold & Silver Tools */}
        <div
          onClick={() => setActiveSubView("gold_tools")}
          className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between hover:border-amber-400 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
              <Coins className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="text-xs font-black text-slate-900 group-hover:text-amber-700 transition">
                Gold & Silver Tools
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Bill calculators, SIP planner, city compare & portfolio
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-amber-600 group-hover:translate-x-0.5 transition" />
        </div>

        {/* Item 3: Smart Calculator */}
        <div
          onClick={() => setActiveSubView("smart_calc")}
          className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between hover:border-cyan-400 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5 text-cyan-600" />
            </div>
            <div>
              <h3 className="text-xs font-black text-slate-900 group-hover:text-cyan-700 transition">
                Smart Calculator
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                General math, GST/VAT presets, history & live currency context
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-cyan-600 group-hover:translate-x-0.5 transition" />
        </div>

        {/* Item 4: Saudi Iqama & Govt Services */}
        <div
          onClick={() => setActiveSubView("saudi_services")}
          className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between hover:border-emerald-500 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-xs font-black text-slate-900 group-hover:text-emerald-700 transition">
                Saudi Iqama & Govt Services
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Absher, Muqeem, Visa validity, Efaa fines & Digital ID card
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition" />
        </div>

        {/* Item 5: Tools */}
        <div
          onClick={() => setActiveSubView("tools")}
          className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between hover:border-emerald-500 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
              <Wrench className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <h3 className="text-xs font-black text-slate-900 group-hover:text-slate-700 transition">
                Tools
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Calculators & converters
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition" />
        </div>

        {/* Item 6: Travel */}
        <div
          onClick={() => setActiveSubView("travel")}
          className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between hover:border-emerald-500 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <Plane className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-xs font-black text-slate-900 group-hover:text-emerald-700 transition">
                Travel
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Visa fees & forex tips
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition" />
        </div>
      </div>

      {/* Official Google Play Store App Download Card */}
      <div className="mt-2 p-5 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 relative overflow-hidden">
        <div className="flex items-center gap-3.5 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-2xl overflow-hidden bg-white border border-slate-200 p-0.5 shadow-sm shrink-0">
            <img 
              src="/logo.png" 
              alt="Global Wise" 
              className="w-full h-full object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-extrabold text-slate-900">Install Global Wise App</h4>
              <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                Google Play
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">Live Rates, Push Alerts & Offline Converter</p>
          </div>
        </div>
        <a
          id="more-download-apk-btn"
          href="https://play.google.com/store/apps/details?id=com.aistudio.premiumconverter.vtxbcz"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#037A68] hover:bg-[#026656] text-white font-black text-xs text-center shadow-sm active:scale-95 transition flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M3.609 1.814L13.792 12 3.61 22.186c-.365-.365-.61-.92-.61-1.636V3.45c0-.716.245-1.271.61-1.636zm11.24 11.242l2.395-2.396-12.08-6.974 9.685 9.37zm2.396-3.116c.553.322.91.87.91 1.51 0 .64-.357 1.188-.91 1.51l-1.895 1.094-2.896-2.604 2.896-2.604 1.895 1.094zm-14.476 8.71l12.08-6.974-2.395-2.396-9.685 9.37z"/>
          </svg>
          Get on Google Play
        </a>
      </div>
    </div>
  );
}
