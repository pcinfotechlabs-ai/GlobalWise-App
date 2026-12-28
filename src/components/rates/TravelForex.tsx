import { useState, useMemo } from "react";
import { ArrowLeft, Globe, Info, Landmark, Plane, Compass, RefreshCw, PhoneCall } from "lucide-react";
import { ThemePalette } from "../../types";

interface TravelForexProps {
  palette: ThemePalette;
  rates: Record<string, number>;
  decimalPrecision: number;
  onBack: () => void;
}

interface VisaRecord {
  type: string;
  fee: string;
  validity: string;
  note: string;
}

interface CountryTravelData {
  countryName: string;
  flag: string;
  currencyCode: string;
  visas: VisaRecord[];
  tips: string[];
  powerPlug: string;
  timeToVisit: string;
  emergencyPhone: string;
  languages: string;
}

const TRAVEL_DATA: Record<string, CountryTravelData> = {
  SA: {
    countryName: "Saudi Arabia",
    flag: "🇸🇦",
    currencyCode: "SAR",
    visas: [
      { type: "Tourist eVisa", fee: "SAR 440", validity: "1 Year (Multiple Entry)", note: "Available online for 49 countries or US/UK/Schengen visa holders." },
      { type: "Business Visit", fee: "SAR 500", validity: "90 Days", note: "Requires invitation letter from a licensed Saudi enterprise." },
      { type: "Family Visit", fee: "SAR 350", validity: "90 Days", note: "Sponsored by first-degree Saudi residents." },
      { type: "Transit Visa", fee: "Free", validity: "96 Hours", note: "Includes 1-night hotel stay via Flynas / Saudia bookings." }
    ],
    tips: [
      "Respect local conservative customs and dress codes in public areas.",
      "Most shops and offices temporarily pause operations for 25 minutes during prayer times.",
      "Saudi Riyal (SAR) is pegged to the US Dollar at exactly 3.75 SAR = 1 USD.",
      "Tipping is highly appreciated but not mandatory (typically 10% in high-end diners)."
    ],
    powerPlug: "Type G (230V / 60Hz)",
    timeToVisit: "November to March (Cool winter season)",
    emergencyPhone: "911",
    languages: "Arabic (Official), English widely spoken"
  },
  IN: {
    countryName: "India",
    flag: "🇮🇳",
    currencyCode: "INR",
    visas: [
      { type: "e-Tourist Visa", fee: "USD 25 - 80", validity: "30 Days to 5 Years", note: "Apply online at least 4 days prior to arrival. Fully paperless." },
      { type: "Business eVisa", fee: "USD 80", validity: "1 Year (Multiple Entry)", note: "Requires invitation letter and business card copy." },
      { type: "Medical Visa", fee: "USD 80", validity: "60 Days (Triple Entry)", note: "For professional medical treatments in recognized Indian clinics." },
      { type: "Visa on Arrival", fee: "INR 2,000", validity: "60 Days", note: "Strictly limited to citizens of Japan, South Korea, and UAE." }
    ],
    tips: [
      "Keep plenty of small cash denominations (₹10, ₹20, ₹50, ₹100) for local markets and auto-rickshaws.",
      "UPI is the absolute king of payments in India. Most local vendors accept digital UPI scan codes.",
      "Avoid raw tap water; always purchase sealed mineral bottled water.",
      "Remove your shoes before entering temples, shrines, or local households."
    ],
    powerPlug: "Type C / D / M (230V / 50Hz)",
    timeToVisit: "October to March (Pleasant weather across plains)",
    emergencyPhone: "112",
    languages: "Hindi & English (Official), along with 22 regional state languages"
  },
  AE: {
    countryName: "United Arab Emirates",
    flag: "🇦🇪",
    currencyCode: "AED",
    visas: [
      { type: "Visa on Arrival", fee: "Free", validity: "30 - 90 Days", note: "Offered to 70+ nations including GCC, USA, UK, EU, and India (with US visa)." },
      { type: "Pre-arranged Tourist", fee: "AED 250 - 650", validity: "30 - 60 Days", note: "Sponsored by travel agencies, hotels, or airlines online." },
      { type: "Green Visa (Residency)", fee: "AED 2,280", validity: "5 Years", note: "Self-sponsored for skilled professionals, investors, and freelancers." },
      { type: "Job Seeker Visa", fee: "AED 1,495", validity: "60 - 120 Days", note: "Allows graduates of top 500 world universities to scout jobs." }
    ],
    tips: [
      "The UAE Dirham (AED) is pegged securely to the US Dollar at exactly 3.6725 AED = 1 USD.",
      "Dubai metro is incredibly clean, cheap, and convenient. Purchase a 'Nol' card first.",
      "Public displays of intense affection are socially discouraged.",
      "Sunday is now a standard regular business working day in the UAE (weekend is Sat/Sun)."
    ],
    powerPlug: "Type G (230V / 50Hz)",
    timeToVisit: "November to February (Perfect outdoor sunshine)",
    emergencyPhone: "999",
    languages: "Arabic (Official), English is the primary language of business"
  },
  US: {
    countryName: "United States",
    flag: "🇺🇸",
    currencyCode: "USD",
    visas: [
      { type: "ESTA (Visa Waiver)", fee: "USD 21", validity: "2 Years (90 Days stay)", note: "Offered online to 41 Visa Waiver Program partner nations." },
      { type: "B1/B2 Visitor Visa", fee: "USD 185", validity: "Up to 10 Years", note: "Requires physical interview at US Embassy/Consulate with proof of ties." },
      { type: "F1 Student Visa", fee: "USD 185 + SEVIS", validity: "Duration of Status", note: "For full-time academic students at accredited institutions." },
      { type: "H-1B Specialty Work", fee: "Sponsored", validity: "3 - 6 Years", note: "Employer-sponsored professional skilled worker visa." }
    ],
    tips: [
      "Prices listed in stores do NOT include sales tax. Expect an extra 5% to 10% added at the register.",
      "Tipping is practically mandatory in sit-down restaurants (15% to 20% of subtotal is standard).",
      "Renting a car is highly recommended for traveling outside major city centers like NYC.",
      "Emergency medical bills are extremely expensive; never travel without comprehensive medical insurance."
    ],
    powerPlug: "Type A / B (120V / 60Hz)",
    timeToVisit: "September to November (Autumn foliage) or April to June (Spring)",
    emergencyPhone: "911",
    languages: "English (De Facto), Spanish is extremely common"
  }
};

export default function TravelForex({ palette, rates, decimalPrecision, onBack }: TravelForexProps) {
  const [selectedCountry, setSelectedCountry] = useState<"SA" | "IN" | "AE" | "US">("SA");
  
  // Converter States
  const [fiatHome, setFiatHome] = useState("100");
  const [selectedHomeCurrency, setSelectedHomeCurrency] = useState("USD");

  const travel = TRAVEL_DATA[selectedCountry];

  // Live Travel Converter
  const computedConversion = useMemo(() => {
    const homeVal = parseFloat(fiatHome);
    if (isNaN(homeVal) || homeVal <= 0) return 0;

    const rateHomeToUSD = selectedHomeCurrency === "USD" ? 1.0 : (rates[selectedHomeCurrency] || 1.0);
    const rateTargetToUSD = travel.currencyCode === "USD" ? 1.0 : (rates[travel.currencyCode] || 1.0);

    // Convert Home -> USD -> Target
    const valueInUSD = homeVal / rateHomeToUSD;
    return valueInUSD * rateTargetToUSD;
  }, [fiatHome, selectedHomeCurrency, travel.currencyCode, rates]);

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
              ✈️ Travel & Forex <span className="text-xs bg-emerald-100 text-emerald-800 border border-emerald-200 py-0.5 px-1.5 rounded-full font-bold">विज़ा / Forex</span>
            </h2>
            <p className="text-xs text-slate-500">Real-time Intelligence & Global Analytics</p>
          </div>
        </div>
      </div>

      {/* Select Destination Country */}
      <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          <Compass className="w-4 h-4 text-blue-500" /> Choose Destination Country / देश
        </span>
        <div className="flex bg-slate-50 border border-slate-200 p-1 rounded-xl w-full md:w-auto">
          {(["SA", "IN", "AE", "US"] as const).map(cCode => (
            <button
              key={cCode}
              onClick={() => setSelectedCountry(cCode)}
              className={`flex-1 md:flex-none md:px-6 py-2 rounded-lg text-xs font-bold transition-all ${selectedCountry === cCode ? "bg-emerald-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
            >
              {TRAVEL_DATA[cCode].flag} {TRAVEL_DATA[cCode].countryName}
            </button>
          ))}
        </div>
      </div>

      {/* Main Visa & Travel Information block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Visa Requirements Table */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest text-left">
            Visa Regulations ({travel.countryName})
          </h3>

          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  <th className="p-3">Visa Category</th>
                  <th className="p-3">Govt Fee / Validity</th>
                  <th className="p-3">Eligibility Rules & Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {travel.visas.map((v, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition">
                    <td className="p-3 font-bold text-slate-900">{v.type}</td>
                    <td className="p-3">
                      <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 py-0.5 px-1.5 rounded-md font-bold text-[10px]">
                        {v.fee}
                      </span>
                      <p className="text-[10px] text-slate-400 mt-1">{v.validity}</p>
                    </td>
                    <td className="p-3 text-slate-500 leading-relaxed max-w-[280px]">{v.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Travel Converter & Quick Specs */}
        <div className="flex flex-col gap-4">
          
          {/* Quick Travel specs */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 border-b border-slate-100 pb-2 text-left">Pocket Destination Guide</h3>
            <div className="flex flex-col gap-2.5 text-xs">
              
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-medium">Power Sockets:</span>
                <span className="font-extrabold text-slate-800">{travel.powerPlug}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-medium">Best Month:</span>
                <span className="font-extrabold text-slate-800">{travel.timeToVisit}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-medium">Languages:</span>
                <span className="font-extrabold text-slate-800 text-right max-w-[150px] truncate">{travel.languages}</span>
              </div>

              <div className="flex justify-between items-center border-t border-slate-100 pt-2 text-red-600 font-bold">
                <span className="flex items-center gap-1">
                  <PhoneCall className="w-3.5 h-3.5" /> Emergency Contacts:
                </span>
                <span className="text-sm font-black bg-red-50 px-2 py-0.5 rounded-lg">{travel.emergencyPhone}</span>
              </div>

            </div>
          </div>

          {/* Dynamic Travel Converter Pocket */}
          <div className="p-4 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/20 shadow-sm flex flex-col gap-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-emerald-800 flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" />
              Travel Cash Converter
            </h3>

            <div className="flex flex-col gap-2.5">
              <div className="flex flex-col gap-1 text-left">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Home Currency Source</label>
                <div className="flex gap-2">
                  <select
                    value={selectedHomeCurrency}
                    onChange={(e) => setSelectedHomeCurrency(e.target.value)}
                    className="p-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-850 cursor-pointer outline-none"
                  >
                    <option value="INR">🇮🇳 INR</option>
                    <option value="USD">🇺🇸 USD</option>
                    <option value="SAR">🇸🇦 SAR</option>
                    <option value="AED">🇦🇪 AED</option>
                  </select>
                  <input
                    type="number"
                    value={fiatHome}
                    onChange={(e) => setFiatHome(e.target.value)}
                    className="flex-1 p-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 font-bold focus:outline-none focus:border-emerald-500"
                    placeholder="Amount..."
                  />
                </div>
              </div>

              <div className="bg-slate-850 text-white p-3 rounded-xl flex flex-col gap-1 items-center justify-center mt-1">
                <span className="text-[9px] font-bold uppercase tracking-wider opacity-85">Exchange Output ({travel.currencyCode})</span>
                <span className="text-lg font-black text-emerald-400">
                  {travel.currencyCode === "INR" ? "₹" : travel.currencyCode === "SAR" ? "SR " : travel.currencyCode === "AED" ? "DH " : "$"}
                  {computedConversion.toLocaleString(undefined, { minimumFractionDigits: decimalPrecision, maximumFractionDigits: decimalPrecision })}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Tips / Local Customs Details list */}
      <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm text-left">
        <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2 mb-3">
          ✈️ Local Travel Customs & Smart Tips
        </h3>
        <ul className="list-disc list-inside text-xs text-slate-600 space-y-2">
          {travel.tips.map((tip, idx) => (
            <li key={idx} className="leading-relaxed">{tip}</li>
          ))}
        </ul>
      </div>

    </div>
  );
}
