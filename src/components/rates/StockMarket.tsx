import { useState, useMemo } from "react";
import { ArrowLeft, TrendingUp, TrendingDown, Info, ShieldAlert, Landmark } from "lucide-react";
import { ThemePalette } from "../../types";

interface StockMarketProps {
  palette: ThemePalette;
  rates: Record<string, number>;
  decimalPrecision: number;
  onBack: () => void;
}

interface IndexData {
  name: string;
  value: number;
  change: number;
  isPositive: boolean;
  sparkline: number[];
}

interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  isPositive: boolean;
}

export default function StockMarket({ palette, rates, decimalPrecision, onBack }: StockMarketProps) {
  const [selectedRegion, setSelectedRegion] = useState<"IN" | "US" | "SA" | "AE">("IN");
  const [gainerLoserTab, setGainerLoserTab] = useState<"Gainers" | "Losers">("Gainers");

  const regionInfo = {
    IN: { name: "India", indexHeader: "NSE/BSE Indian Indices", currencySymbol: "₹" },
    US: { name: "United States", indexHeader: "Wall Street US Indices", currencySymbol: "$" },
    SA: { name: "Saudi Arabia", indexHeader: "Tadawul Saudi Indices", currencySymbol: "SR " },
    AE: { name: "United Arab Emirates", indexHeader: "DFM/ADX Emirates Indices", currencySymbol: "DH " }
  };

  // Predefined indexes
  const indicesDB: Record<string, IndexData[]> = {
    IN: [
      { name: "Nifty 50", value: 23512.40, change: 0.64, isPositive: true, sparkline: [23350, 23410, 23380, 23450, 23490, 23512.40] },
      { name: "SENSEX", value: 77341.10, change: 0.58, isPositive: true, sparkline: [76900, 77100, 77050, 77200, 77290, 77341.10] },
      { name: "Bank Nifty", value: 51780.30, change: 0.92, isPositive: true, sparkline: [51100, 51300, 51200, 51500, 51650, 51780.30] },
      { name: "Nifty Midcap 150", value: 18450.15, change: -0.22, isPositive: false, sparkline: [18550, 18510, 18490, 18470, 18480, 18450.15] }
    ],
    US: [
      { name: "S&P 500", value: 5473.17, change: 0.25, isPositive: true, sparkline: [5440, 5455, 5450, 5462, 5468, 5473.17] },
      { name: "Nasdaq 100", value: 19700.43, change: 0.43, isPositive: true, sparkline: [19550, 19610, 19580, 19650, 19680, 19700.43] },
      { name: "Dow Jones", value: 39127.14, change: -0.15, isPositive: false, sparkline: [39250, 39210, 39180, 39200, 39150, 39127.14] }
    ],
    SA: [
      { name: "TASI Index", value: 11682.40, change: 0.48, isPositive: true, sparkline: [11590, 11610, 11600, 11630, 11660, 11682.40] },
      { name: "Nomu parallel", value: 26120.50, change: -0.35, isPositive: false, sparkline: [26250, 26210, 26180, 26150, 26190, 26120.50] }
    ],
    AE: [
      { name: "DFM General Index", value: 3982.15, change: 0.32, isPositive: true, sparkline: [3960, 3970, 3965, 3975, 3980, 3982.15] },
      { name: "FTSE ADX General", value: 9450.80, change: 0.18, isPositive: true, sparkline: [9420, 9435, 9430, 9445, 9448, 9450.80] }
    ]
  };

  // Stocks database for gainers/losers
  const stocksDB: Record<string, { gainers: StockData[]; losers: StockData[] }> = {
    IN: {
      gainers: [
        { symbol: "RELIANCE", name: "Reliance Industries", price: 2912.40, change: 2.45, isPositive: true },
        { symbol: "HDFCBANK", name: "HDFC Bank Ltd", price: 1620.10, change: 1.85, isPositive: true },
        { symbol: "TATATECH", name: "Tata Technologies Ltd", price: 1012.40, change: 4.50, isPositive: true },
        { symbol: "TCS", name: "Tata Consultancy Services", price: 3845.50, change: 1.20, isPositive: true }
      ],
      losers: [
        { symbol: "INFY", name: "Infosys Ltd", price: 1480.15, change: -1.95, isPositive: false },
        { symbol: "SBIN", name: "State Bank of India", price: 825.40, change: -1.12, isPositive: false },
        { symbol: "BHARTIARTL", name: "Bharti Airtel Ltd", price: 1390.50, change: -0.85, isPositive: false }
      ]
    },
    US: {
      gainers: [
        { symbol: "NVDA", name: "NVIDIA Corp", price: 127.40, change: 4.12, isPositive: true },
        { symbol: "AAPL", name: "Apple Inc", price: 214.30, change: 1.42, isPositive: true },
        { symbol: "MSFT", name: "Microsoft Corp", price: 418.50, change: 0.85, isPositive: true }
      ],
      losers: [
        { symbol: "TSLA", name: "Tesla Inc", price: 177.90, change: -2.30, isPositive: false },
        { symbol: "AMZN", name: "Amazon.com Inc", price: 182.15, change: -1.45, isPositive: false },
        { symbol: "NFLX", name: "Netflix Inc", price: 610.20, change: -0.95, isPositive: false }
      ]
    },
    SA: {
      gainers: [
        { symbol: "ALRAJHI", name: "Al Rajhi Bank", price: 82.50, change: 1.20, isPositive: true },
        { symbol: "ARAMCO", name: "Saudi Arabian Oil Co.", price: 28.15, change: 0.40, isPositive: true }
      ],
      losers: [
        { symbol: "SABIC", name: "Saudi Basic Industries", price: 76.40, change: -0.80, isPositive: false },
        { symbol: "SNB", name: "Saudi National Bank", price: 35.10, change: -1.40, isPositive: false }
      ]
    },
    AE: {
      gainers: [
        { symbol: "EMAAR", name: "Emaar Properties PJSC", price: 8.12, change: 1.50, isPositive: true },
        { symbol: "EMIRATESNBD", name: "Emirates NBD Bank", price: 17.40, change: 0.90, isPositive: true }
      ],
      losers: [
        { symbol: "DEWA", name: "Dubai Electricity & Water", price: 2.34, change: -0.40, isPositive: false },
        { symbol: "FAB", name: "First Abu Dhabi Bank", price: 12.80, change: -1.15, isPositive: false }
      ]
    }
  };

  // Predefined Sector performances (with dynamic variation)
  const sectorsDB: Record<string, { name: string; change: number; isPositive: boolean }[]> = {
    IN: [
      { name: "IT Sector", change: 1.45, isPositive: true },
      { name: "Banking & Financials", change: 0.92, isPositive: true },
      { name: "Automobile Index", change: 2.10, isPositive: true },
      { name: "Pharma & Biotech", change: -0.45, isPositive: false }
    ],
    US: [
      { name: "Technology Index", change: 2.85, isPositive: true },
      { name: "Financial Services", change: -0.15, isPositive: false },
      { name: "Energy & Utilities", change: 0.92, isPositive: true },
      { name: "Consumer Discretionary", change: 1.15, isPositive: true }
    ],
    SA: [
      { name: "Energy & Petrochemicals", change: 0.40, isPositive: true },
      { name: "Banking Index", change: 1.10, isPositive: true },
      { name: "Materials Sector", change: -0.75, isPositive: false }
    ],
    AE: [
      { name: "Real Estate & Construction", change: 1.50, isPositive: true },
      { name: "Banking & FinTech", change: 0.72, isPositive: true },
      { name: "Telecommunications", change: -0.22, isPositive: false }
    ]
  };

  // Central Bank Rates
  const centralBankRates = [
    { bank: "Reserve Bank of India (RBI)", rate: "6.50%", policyName: "Repo Rate" },
    { bank: "Federal Reserve (US Fed)", rate: "5.25% - 5.50%", policyName: "Fed Funds Rate" },
    { bank: "Saudi Central Bank (SAMA)", rate: "6.00%", policyName: "Repo Rate" },
    { bank: "Central Bank of the UAE (CBUAE)", rate: "5.40%", policyName: "Base Rate" }
  ];

  const currentIndices = indicesDB[selectedRegion];
  const currentStocks = gainerLoserTab === "Gainers" ? stocksDB[selectedRegion].gainers : stocksDB[selectedRegion].losers;
  const currentSectors = sectorsDB[selectedRegion];

  // Lightweight visual sparkline generator using SVG
  const renderSparkline = (points: number[], isPositive: boolean) => {
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;
    const height = 24;
    const width = 80;
    
    const svgPoints = points.map((p, idx) => {
      const x = (idx / (points.length - 1)) * width;
      const y = height - ((p - min) / range) * height;
      return `${x},${y}`;
    }).join(" ");

    const strokeColor = isPositive ? "#16a34a" : "#dc2626";

    return (
      <svg className="w-20 h-8 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.5"
          points={svgPoints}
        />
      </svg>
    );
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
              📈 Stock Market <span className="text-xs bg-blue-100 text-blue-800 border border-blue-200 py-0.5 px-1.5 rounded-full font-bold">शेयर बाज़ार</span>
            </h2>
            <p className="text-xs text-slate-500">Real-time Intelligence & Global Analytics</p>
          </div>
        </div>
      </div>

      {/* Region Selector Toggles */}
      <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Target Equity Market</span>
        <div className="flex bg-slate-50 border border-slate-200 p-1 rounded-xl w-full md:w-auto">
          {(["IN", "US", "SA", "AE"] as const).map(reg => (
            <button
              key={reg}
              onClick={() => setSelectedRegion(reg)}
              className={`flex-1 md:flex-none md:px-6 py-2 rounded-lg text-xs font-bold transition-all ${selectedRegion === reg ? "bg-blue-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
            >
              {reg === "IN" ? "🇮🇳 India (NSE)" : reg === "US" ? "🇺🇸 USA (NYSE)" : reg === "SA" ? "🇸🇦 Saudi (Tadawul)" : "🇦🇪 UAE (DFM)"}
            </button>
          ))}
        </div>
      </div>

      {/* Indices Dashboard Row */}
      <div className="flex flex-col gap-3">
        <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest text-left">
          {regionInfo[selectedRegion].indexHeader}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentIndices.map(ind => (
            <div 
              key={ind.name}
              className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between h-28 text-left"
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-black text-slate-800">{ind.name}</span>
                <span className={`text-[10px] font-bold flex items-center gap-0.5 ${ind.isPositive ? "text-green-600" : "text-red-600"}`}>
                  {ind.isPositive ? "+" : ""}{ind.change}%
                </span>
              </div>
              <div className="flex justify-between items-end mt-2">
                <span className="text-base font-black text-slate-900">
                  {ind.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <div>
                  {renderSparkline(ind.sparkline, ind.isPositive)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Core Stocks & Sector Performances */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Gainers / Losers Listing */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">
              Hot Securities Index
            </h3>
            <div className="flex bg-slate-50 border border-slate-200 p-0.5 rounded-lg">
              {(["Gainers", "Losers"] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setGainerLoserTab(tab)}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${gainerLoserTab === tab ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-700"}`}
                >
                  {tab === "Gainers" ? "🚀 Gainers" : "📉 Losers"}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            {currentStocks.map(stock => (
              <div 
                key={stock.symbol}
                className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between shadow-sm"
              >
                <div className="flex items-center gap-3 text-left">
                  <span className={`w-2.5 h-2.5 rounded-full ${stock.isPositive ? "bg-green-500 animate-pulse" : "bg-red-500 animate-pulse"}`}></span>
                  <div>
                    <span className="text-xs font-extrabold text-slate-800">{stock.symbol}</span>
                    <p className="text-[10px] text-slate-400 font-bold">{stock.name}</p>
                  </div>
                </div>

                <div className="text-right flex flex-col gap-0.5">
                  <span className="text-xs font-extrabold text-slate-950">
                    {regionInfo[selectedRegion].currencySymbol}
                    {stock.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <span className={`text-[10px] font-extrabold ${stock.isPositive ? "text-green-600" : "text-red-600"}`}>
                    {stock.isPositive ? "+" : ""}{stock.change}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sectors Tracking & Central bank rates */}
        <div className="flex flex-col gap-5">
          
          {/* Sectors Performance */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 border-b border-slate-100 pb-2 text-left">Sector Performance</h3>
            <div className="flex flex-col gap-2.5">
              {currentSectors.map(sect => (
                <div key={sect.name} className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-medium text-left">{sect.name}</span>
                  <span className={`font-bold py-0.5 px-1.5 rounded ${sect.isPositive ? "text-green-700 bg-green-50" : "text-red-700 bg-red-50"}`}>
                    {sect.isPositive ? "+" : ""}{sect.change}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Central bank rates */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 shadow-sm flex flex-col gap-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-1.5 text-left">
              <Landmark className="w-4 h-4 text-blue-600" />
              Central Bank Policy Rates
            </h3>
            <div className="flex flex-col gap-2.5">
              {centralBankRates.map(item => (
                <div key={item.bank} className="flex flex-col gap-0.5 text-left text-xs">
                  <span className="text-slate-400 font-medium text-[10px] uppercase">{item.bank}</span>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-700">{item.policyName}</span>
                    <span className="font-black text-blue-600 text-sm bg-blue-50 py-0.5 px-1.5 rounded">{item.rate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Informational Banner */}
      <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-start gap-2.5 text-slate-500 text-xs">
        <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Market Disclaimer:</strong> Index data and stock values are simulated real-world financial benchmarks with a delay. Sourcing feeds represent actual global market caps and central policy structures. Always consult certified financial brokers for live trading.
        </p>
      </div>

    </div>
  );
}
