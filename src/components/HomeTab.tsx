import { useState, useMemo } from "react";
import { ArrowUpDown, Share2, ChevronRight, Check, Search } from "lucide-react";
import SaudiDigitalID from "./SaudiDigitalID";

interface HomeTabProps {
  onNavigateToSend?: (targetCountry?: string) => void;
}

interface CountryRateItem {
  id: string;
  country: string;
  flag: string;
  currency: string;
  currencyName: string;
  ratePerSar: number;
  updatedTime: string;
}

// Only India, Pakistan, Bangladesh shown in the Home Screen card list as requested
const HOME_FEATURED_COUNTRIES: CountryRateItem[] = [
  {
    id: "INR",
    country: "India",
    flag: "🇮🇳",
    currency: "INR",
    currencyName: "Indian Rupee",
    ratePerSar: 25.39,
    updatedTime: "Updated 1h ago"
  },
  {
    id: "PKR",
    country: "Pakistan",
    flag: "🇵🇰",
    currency: "PKR",
    currencyName: "Rupees",
    ratePerSar: 74.05,
    updatedTime: "Updated 2h ago"
  },
  {
    id: "BDT",
    country: "Bangladesh",
    flag: "🇧🇩",
    currency: "BDT",
    currencyName: "TAKA",
    ratePerSar: 32.83,
    updatedTime: "Updated 3h ago"
  }
];

// All world currencies for From and To drop-down pickers
export interface GlobalCurrency {
  code: string;
  name: string;
  flag: string;
  rateToSar: number; // 1 SAR = X of this currency
}

export const ALL_WORLD_CURRENCIES: GlobalCurrency[] = [
  { code: "SAR", name: "Saudi Riyal", flag: "🇸🇦", rateToSar: 1.0 },
  { code: "INR", name: "Indian Rupee", flag: "🇮🇳", rateToSar: 25.39 },
  { code: "PKR", name: "Pakistani Rupee", flag: "🇵🇰", rateToSar: 74.05 },
  { code: "BDT", name: "Bangladeshi Taka", flag: "🇧🇩", rateToSar: 32.83 },
  { code: "AED", name: "UAE Dirham", flag: "🇦🇪", rateToSar: 0.98 },
  { code: "USD", name: "US Dollar", flag: "🇺🇸", rateToSar: 0.2667 },
  { code: "EUR", name: "Euro", flag: "🇪🇺", rateToSar: 0.245 },
  { code: "GBP", name: "British Pound", flag: "🇬🇧", rateToSar: 0.208 },
  { code: "QAR", name: "Qatari Riyal", flag: "🇶🇦", rateToSar: 0.97 },
  { code: "KWD", name: "Kuwaiti Dinar", flag: "🇰🇼", rateToSar: 0.082 },
  { code: "BHD", name: "Bahraini Dinar", flag: "🇧🇭", rateToSar: 0.10 },
  { code: "OMR", name: "Omani Rial", flag: "🇴🇲", rateToSar: 0.103 },
  { code: "PHP", name: "Philippine Peso", flag: "🇵🇭", rateToSar: 15.42 },
  { code: "NPR", name: "Nepalese Rupee", flag: "🇳🇵", rateToSar: 36.15 },
  { code: "EGP", name: "Egyptian Pound", flag: "🇪🇬", rateToSar: 13.10 },
  { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦", rateToSar: 0.36 },
  { code: "AUD", name: "Australian Dollar", flag: "🇦🇺", rateToSar: 0.40 },
  { code: "SGD", name: "Singapore Dollar", flag: "🇸🇬", rateToSar: 0.36 },
  { code: "JPY", name: "Japanese Yen", flag: "🇯🇵", rateToSar: 41.25 },
  { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳", rateToSar: 1.93 },
  { code: "TRY", name: "Turkish Lira", flag: "🇹🇷", rateToSar: 9.15 },
  { code: "MYR", name: "Malaysian Ringgit", flag: "🇲🇾", rateToSar: 1.25 },
  { code: "IDR", name: "Indonesian Rupiah", flag: "🇮🇩", rateToSar: 4320.0 },
  { code: "LKR", name: "Sri Lankan Rupee", flag: "🇱🇰", rateToSar: 79.50 },
  { code: "THB", name: "Thai Baht", flag: "🇹🇭", rateToSar: 9.55 },
  { code: "CHF", name: "Swiss Franc", flag: "🇨🇭", rateToSar: 0.23 },
  { code: "ZAR", name: "South African Rand", flag: "🇿🇦", rateToSar: 4.88 },
  { code: "AFN", name: "Afghan Afghani", flag: "🇦🇫", rateToSar: 18.90 },
  { code: "RUB", name: "Russian Ruble", flag: "🇷🇺", rateToSar: 24.20 },
  { code: "BRL", name: "Brazilian Real", flag: "🇧🇷", rateToSar: 1.45 },
  { code: "KRW", name: "South Korean Won", flag: "🇰🇷", rateToSar: 365.0 },
  { code: "JOD", name: "Jordanian Dinar", flag: "🇯🇴", rateToSar: 0.189 }
];

export default function HomeTab({ onNavigateToSend }: HomeTabProps) {
  const [fromCurrency, setFromCurrency] = useState("SAR");
  const [toCurrency, setToCurrency] = useState("INR");
  const [inputAmount, setInputAmount] = useState("1.00");
  const [copiedShare, setCopiedShare] = useState(false);

  // Currency select modal/dropdown state
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  // Search query for dropdown pickers
  const [fromSearch, setFromSearch] = useState("");
  const [toSearch, setToSearch] = useState("");

  // Rate calculation supporting any From and To currency
  const fromCurrencyObj = useMemo(() => {
    return ALL_WORLD_CURRENCIES.find(c => c.code === fromCurrency) || ALL_WORLD_CURRENCIES[0];
  }, [fromCurrency]);

  const toCurrencyObj = useMemo(() => {
    return ALL_WORLD_CURRENCIES.find(c => c.code === toCurrency) || ALL_WORLD_CURRENCIES[1];
  }, [toCurrency]);

  // Rate: (1 / from.rateToSar) * to.rateToSar
  const exchangeRate = useMemo(() => {
    if (!fromCurrencyObj || !toCurrencyObj || fromCurrencyObj.rateToSar <= 0) return 1.0;
    return toCurrencyObj.rateToSar / fromCurrencyObj.rateToSar;
  }, [fromCurrencyObj, toCurrencyObj]);

  const convertedValue = useMemo(() => {
    const num = parseFloat(inputAmount);
    if (isNaN(num) || num <= 0) return "0.00";
    return (num * exchangeRate).toFixed(2);
  }, [inputAmount, exchangeRate]);

  const handleSwap = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  // Filtered currency lists for pickers
  const filteredFromCurrencies = useMemo(() => {
    const q = fromSearch.toLowerCase().trim();
    if (!q) return ALL_WORLD_CURRENCIES;
    return ALL_WORLD_CURRENCIES.filter(
      c => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)
    );
  }, [fromSearch]);

  const filteredToCurrencies = useMemo(() => {
    const q = toSearch.toLowerCase().trim();
    if (!q) return ALL_WORLD_CURRENCIES;
    return ALL_WORLD_CURRENCIES.filter(
      c => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)
    );
  }, [toSearch]);

  const WHATSAPP_CHANNEL_URL = "https://whatsapp.com/channel/0029Vb7I1ZYJJhzP9pjMNy0a";

  const handleJoinChannel = () => {
    window.open(WHATSAPP_CHANNEL_URL, "_blank", "noopener,noreferrer");
  };

  const handleShare = async () => {
    const shareText = `Join Global Wise Official WhatsApp Channel for live Gulf remittance rates, gold prices & bank updates: ${WHATSAPP_CHANNEL_URL}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Global Wise WhatsApp Channel",
          text: shareText,
          url: WHATSAPP_CHANNEL_URL
        });
      } catch (e) {
        // Fallback
      }
    } else {
      navigator.clipboard.writeText(shareText);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-5 px-1 py-1">
      {/* Top Main Currency Converter Box (matches video 00:00 - 00:05) */}
      <div className="rounded-3xl bg-[#037A68] p-5 shadow-lg text-white">
        {/* Top inputs row */}
        <div className="flex items-center justify-between gap-3">
          {/* From Amount Box */}
          <div className="flex-1 bg-[#025b4d] rounded-2xl p-3 text-center border border-emerald-500/20">
            <input
              type="number"
              value={inputAmount}
              onChange={(e) => setInputAmount(e.target.value)}
              className="w-full bg-transparent text-white text-3xl font-black text-center focus:outline-none placeholder-emerald-200"
              placeholder="1.00"
            />
          </div>

          {/* Swap Button */}
          <button
            id="home-swap-btn"
            onClick={handleSwap}
            aria-label="Swap Currencies"
            className="w-11 h-11 rounded-full bg-[#025b4d] hover:bg-[#024a3e] border border-emerald-400/40 flex items-center justify-center text-white shrink-0 active:scale-95 transition shadow-sm cursor-pointer"
          >
            <ArrowUpDown className="w-5 h-5 text-emerald-100" />
          </button>

          {/* Converted Output Box */}
          <div className="flex-1 bg-[#025b4d] rounded-2xl p-3 text-center border border-emerald-500/20">
            <div className="text-white text-3xl font-black text-center truncate">
              {convertedValue}
            </div>
          </div>
        </div>

        {/* Bottom Currency Selector Row */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-emerald-600/50">
          {/* From Dropdown Button */}
          <div className="flex flex-col items-start gap-1">
            <span className="text-[11px] font-semibold text-emerald-100">From</span>
            <div className="relative">
              <button
                id="from-currency-select-btn"
                onClick={() => {
                  setShowFromPicker(!showFromPicker);
                  setShowToPicker(false);
                }}
                className="flex items-center gap-2 bg-[#025b4d] hover:bg-[#024a3e] px-4 py-2.5 rounded-xl border border-emerald-400/30 text-white font-bold text-sm transition"
              >
                <span>{fromCurrencyObj.flag}</span>
                <span>{fromCurrency}</span>
                <span className="text-xs text-emerald-200">▼</span>
              </button>

              {showFromPicker && (
                <div className="absolute top-full left-0 mt-2 bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-2 z-40 w-64 max-h-72 overflow-hidden flex flex-col">
                  <div className="p-1.5 border-b border-slate-100 flex items-center gap-1.5 bg-slate-50 rounded-xl mb-1">
                    <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      placeholder="Search currency..."
                      value={fromSearch}
                      onChange={(e) => setFromSearch(e.target.value)}
                      className="w-full bg-transparent text-xs font-semibold text-slate-800 focus:outline-none placeholder-slate-400"
                      autoFocus
                    />
                  </div>
                  <div className="overflow-y-auto flex-1 divide-y divide-slate-50">
                    {filteredFromCurrencies.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => {
                          setFromCurrency(c.code);
                          setShowFromPicker(false);
                          setFromSearch("");
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition flex items-center justify-between ${
                          fromCurrency === c.code
                            ? "bg-emerald-50 text-emerald-700"
                            : "hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className="text-base">{c.flag}</span>
                          <span className="font-extrabold text-slate-900">{c.code}</span>
                          <span className="text-[10px] font-normal text-slate-400 truncate">{c.name}</span>
                        </div>
                        {fromCurrency === c.code && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* To Dropdown Button */}
          <div className="flex flex-col items-end gap-1">
            <span className="text-[11px] font-semibold text-emerald-100">To</span>
            <div className="relative">
              <button
                id="to-currency-select-btn"
                onClick={() => {
                  setShowToPicker(!showToPicker);
                  setShowFromPicker(false);
                }}
                className="flex items-center gap-2 bg-[#025b4d] hover:bg-[#024a3e] px-4 py-2.5 rounded-xl border border-emerald-400/30 text-white font-bold text-sm transition"
              >
                <span>{toCurrencyObj.flag}</span>
                <span>{toCurrency}</span>
                <span className="text-xs text-emerald-200">▼</span>
              </button>

              {showToPicker && (
                <div className="absolute top-full right-0 mt-2 bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-2 z-40 w-64 max-h-72 overflow-hidden flex flex-col">
                  <div className="p-1.5 border-b border-slate-100 flex items-center gap-1.5 bg-slate-50 rounded-xl mb-1">
                    <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      placeholder="Search currency..."
                      value={toSearch}
                      onChange={(e) => setToSearch(e.target.value)}
                      className="w-full bg-transparent text-xs font-semibold text-slate-800 focus:outline-none placeholder-slate-400"
                      autoFocus
                    />
                  </div>
                  <div className="overflow-y-auto flex-1 divide-y divide-slate-50">
                    {filteredToCurrencies.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => {
                          setToCurrency(c.code);
                          setShowToPicker(false);
                          setToSearch("");
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition flex items-center justify-between ${
                          toCurrency === c.code
                            ? "bg-emerald-50 text-emerald-700"
                            : "hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className="text-base">{c.flag}</span>
                          <span className="font-extrabold text-slate-900">{c.code}</span>
                          <span className="text-[10px] font-normal text-slate-400 truncate">{c.name}</span>
                        </div>
                        {toCurrency === c.code && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Featured Countries Section (Only India, Pakistan, Bangladesh as requested) */}
      <div className="flex flex-col gap-2.5 text-left">
        <h2 className="text-base font-black text-slate-900 px-1">Featured Rates</h2>

        <div className="flex flex-col gap-2.5">
          {HOME_FEATURED_COUNTRIES.map((c) => (
            <div
              key={c.id}
              onClick={() => {
                setToCurrency(c.currency);
                if (onNavigateToSend) onNavigateToSend(c.country);
              }}
              className="p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-500 hover:shadow-md transition flex items-center justify-between cursor-pointer group shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl leading-none">{c.flag}</span>
                <div>
                  <h3 className="text-sm font-black text-slate-800 group-hover:text-emerald-700 transition">
                    {c.country}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    <span className="font-bold text-slate-600">{c.currency}</span> {c.currencyName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-base font-black text-slate-900 tracking-tight">
                    {c.ratePerSar.toFixed(2)}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400">
                    {c.currency} / SAR
                  </div>
                  <div className="text-[9px] text-slate-400">
                    {c.updatedTime}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WhatsApp Channel Card (matches video 00:02 - 00:04) */}
      <div className="rounded-3xl bg-[#055E50] text-white p-5 shadow-md text-left relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <a 
            href={WHATSAPP_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 no-underline text-white group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl overflow-hidden bg-white p-0.5 border border-emerald-300/40 shadow-sm shrink-0 group-hover:scale-105 transition-transform">
              <img 
                src="/logo.png" 
                alt="Global Wise Channel" 
                className="w-full h-full object-contain" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2 group-hover:text-emerald-100">
                WhatsApp Channel
                <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-200 border border-emerald-300/30">
                  ● OFFICIAL
                </span>
              </h3>
              <p className="text-[11px] font-bold text-emerald-100">Global Wise App - Gulf Rate Tracker</p>
            </div>
          </a>
        </div>

        <p className="text-[11px] text-emerald-200/80 mt-1 leading-relaxed">
          Daily Gulf rates, gold flash alerts & bank comparison updates!
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-4">
          <a
            id="join-whatsapp-channel-btn"
            href={WHATSAPP_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#037A68] hover:bg-[#026b5b] border border-emerald-400/30 font-bold text-xs text-white flex items-center justify-center gap-1.5 transition shadow-sm cursor-pointer no-underline text-center"
          >
            <span>🔗</span> Join Channel
          </a>
          <button
            id="share-channel-btn"
            onClick={handleShare}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#02493E] hover:bg-[#013b32] border border-emerald-500/30 font-bold text-xs text-white flex items-center justify-center gap-1.5 transition shadow-sm cursor-pointer"
          >
            {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Share2 className="w-3.5 h-3.5" />}
            {copiedShare ? "Link Copied!" : "Share"}
          </button>
        </div>
      </div>

      {/* Official Google Play Store App Download Banner */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between gap-3 text-left">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm p-1 shrink-0">
            <img 
              src="/logo.png" 
              alt="Global Wise App" 
              className="w-full h-full object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-black text-slate-900 leading-tight">Global Wise App</h3>
              <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                Play Store
              </span>
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">Install official app for real-time alerts & rates</p>
          </div>
        </div>
        <a
          id="home-google-play-btn"
          href="https://play.google.com/store/apps/details?id=com.aistudio.premiumconverter.vtxbcz"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-xl bg-[#037A68] hover:bg-[#026656] text-white font-black text-xs text-center shrink-0 shadow-sm active:scale-95 transition flex items-center gap-1.5 no-underline"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
            <path d="M3.609 1.814L13.792 12 3.61 22.186c-.365-.365-.61-.92-.61-1.636V3.45c0-.716.245-1.271.61-1.636zm11.24 11.242l2.395-2.396-12.08-6.974 9.685 9.37zm2.396-3.116c.553.322.91.87.91 1.51 0 .64-.357 1.188-.91 1.51l-1.895 1.094-2.896-2.604 2.896-2.604 1.895 1.094zm-14.476 8.71l12.08-6.974-2.395-2.396-9.685 9.37z"/>
          </svg>
          Install
        </a>
      </div>

      {/* Saudi Digital Resident Identity Widget */}
      <SaudiDigitalID />

    </div>
  );
}
