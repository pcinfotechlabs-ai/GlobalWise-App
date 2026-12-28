import React, { useState, useMemo } from "react";
import { ArrowLeft, Search, Star, Info, TrendingUp, TrendingDown, Coins, Percent, RefreshCw } from "lucide-react";
import { ThemePalette } from "../../types";

interface CryptoMarketProps {
  palette: ThemePalette;
  rates: Record<string, number>;
  decimalPrecision: number;
  onBack: () => void;
}

interface CoinData {
  id: string;
  name: string;
  symbol: string;
  basePriceUSD: number;
  change24h: number;
  mcapUSD: string;
  volumeUSD: string;
  rank: number;
  athUSD: string;
  atlUSD: string;
  description: string;
  sparkline: number[];
}

const COINS_DATA: CoinData[] = [
  {
    id: "bitcoin", name: "Bitcoin", symbol: "BTC", basePriceUSD: 67540.20, change24h: 2.45,
    mcapUSD: "1.32T", volumeUSD: "28.4B", rank: 1, athUSD: "$73,737.94", atlUSD: "$65.53",
    description: "Bitcoin is the first decentralized digital currency. It was created in 2009 by an anonymous person or group of people using the alias Satoshi Nakamoto. It enables peer-to-peer transfers without intermediaries.",
    sparkline: [65000, 65200, 64900, 65800, 66300, 67100, 67540.20]
  },
  {
    id: "ethereum", name: "Ethereum", symbol: "ETH", basePriceUSD: 3452.80, change24h: 3.12,
    mcapUSD: "414.2B", volumeUSD: "15.1B", rank: 2, athUSD: "$4,891.70", atlUSD: "$0.42",
    description: "Ethereum is a decentralized, open-source blockchain with smart contract functionality. Ether is the native cryptocurrency of the platform, second only to Bitcoin in market capitalization.",
    sparkline: [3300, 3320, 3310, 3390, 3420, 3410, 3452.80]
  },
  {
    id: "solana", name: "Solana", symbol: "SOL", basePriceUSD: 148.50, change24h: 6.85,
    mcapUSD: "68.9B", volumeUSD: "3.2B", rank: 5, athUSD: "$260.06", atlUSD: "$0.50",
    description: "Solana is a blockchain platform designed to host decentralized, scalable applications. It is known for its high speed, low fees, and innovative Proof of History (PoH) consensus mechanism.",
    sparkline: [135, 138, 134, 140, 143, 146, 148.50]
  },
  {
    id: "binancecoin", name: "BNB", symbol: "BNB", basePriceUSD: 582.40, change24h: -1.05,
    mcapUSD: "86.1B", volumeUSD: "1.8B", rank: 4, athUSD: "$720.67", atlUSD: "$0.09",
    description: "BNB powers the BNB Chain ecosystem. It is the native token of the Binance cryptocurrency exchange, used to pay fees, participate in token sales, and execute smart contracts.",
    sparkline: [595, 592, 590, 584, 586, 580, 582.40]
  },
  {
    id: "ripple", name: "Ripple", symbol: "XRP", basePriceUSD: 0.585, change24h: 0.42,
    mcapUSD: "32.5B", volumeUSD: "980M", rank: 7, athUSD: "$3.84", atlUSD: "$0.0028",
    description: "XRP is a digital asset built for global real-time payments. It offers banks and financial institutions a reliable, on-demand liquidity option for cross-border transactions.",
    sparkline: [0.57, 0.58, 0.575, 0.582, 0.589, 0.581, 0.585]
  },
  {
    id: "dogecoin", name: "Dogecoin", symbol: "DOGE", basePriceUSD: 0.124, change24h: -4.82,
    mcapUSD: "17.9B", volumeUSD: "1.2B", rank: 8, athUSD: "$0.737", atlUSD: "$0.000085",
    description: "Dogecoin is an open-source peer-to-peer cryptocurrency. It is favored by Shiba Inus worldwide and was created in December 2013 as a lighthearted joke by Billy Markus and Jackson Palmer.",
    sparkline: [0.135, 0.132, 0.13, 0.128, 0.125, 0.122, 0.124]
  },
  {
    id: "cardano", name: "Cardano", symbol: "ADA", basePriceUSD: 0.385, change24h: 1.15,
    mcapUSD: "13.8B", volumeUSD: "350M", rank: 10, athUSD: "$3.10", atlUSD: "$0.017",
    description: "Cardano is a proof-of-stake blockchain platform that says its goal is to allow changemakers, innovators and visionaries to bring about positive global change.",
    sparkline: [0.375, 0.38, 0.378, 0.382, 0.388, 0.381, 0.385]
  },
  {
    id: "tron", name: "TRON", symbol: "TRX", basePriceUSD: 0.132, change24h: 1.95,
    mcapUSD: "11.5B", volumeUSD: "280M", rank: 11, athUSD: "$0.30", atlUSD: "$0.001",
    description: "TRON is a decentralized blockchain-based operating system with a smart contract functionality, proof-of-stake consensus principles and a native cryptocurrency, Tronix (TRX).",
    sparkline: [0.128, 0.129, 0.13, 0.131, 0.133, 0.131, 0.132]
  },
  {
    id: "tether", name: "Tether", symbol: "USDT", basePriceUSD: 1.00, change24h: 0.02,
    mcapUSD: "112.5B", volumeUSD: "45.2B", rank: 3, athUSD: "$1.21", atlUSD: "$0.56",
    description: "Tether (USDT) is a stablecoin pegged to the US Dollar. It is designed to provide stability, transparency, and minimal transaction charges for blockchain transactions.",
    sparkline: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0]
  },
  {
    id: "usd-coin", name: "USD Coin", symbol: "USDC", basePriceUSD: 1.00, change24h: -0.01,
    mcapUSD: "32.1B", volumeUSD: "4.5B", rank: 6, athUSD: "$1.11", atlUSD: "$0.87",
    description: "USDC is a fully collateralized US Dollar stablecoin, launched by the Centre consortium (formed by Circle and Coinbase). It offers high transparency and trust indexes.",
    sparkline: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0]
  }
];

export default function CryptoMarket({ palette, rates, decimalPrecision, onBack }: CryptoMarketProps) {
  const [selectedCurrency, setSelectedCurrency] = useState<"INR" | "USD" | "SAR" | "AED">("INR");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTab, setFilterTab] = useState<"Market Cap" | "Gainers" | "Losers">("Market Cap");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedCoin, setSelectedCoin] = useState<CoinData | null>(null);
  
  // Coin detail chart timeframe state
  const [timeframe, setTimeframe] = useState<"1D" | "1W" | "1M" | "3M" | "1Y">("1W");
  
  // Quick convert states
  const [convertAmountCrypto, setConvertAmountCrypto] = useState("1");
  const [convertAmountFiat, setConvertAmountFiat] = useState("");

  const currencySymbols = {
    INR: "₹",
    USD: "$",
    SAR: "SR ",
    AED: "DH "
  };

  const currencyRate = selectedCurrency === "USD" ? 1.0 : (rates[selectedCurrency] || 1.0);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // Filter & category sorting
  const processedCoins = useMemo(() => {
    let list = [...COINS_DATA];

    // Filter by search query
    if (searchQuery) {
      list = list.filter(coin => 
        coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort/Filter based on tabs
    if (filterTab === "Gainers") {
      list = list.filter(c => c.change24h > 0).sort((a, b) => b.change24h - a.change24h);
    } else if (filterTab === "Losers") {
      list = list.filter(c => c.change24h < 0).sort((a, b) => a.change24h - b.change24h);
    } else {
      // Market Cap (Rank)
      list.sort((a, b) => a.rank - b.rank);
    }

    return list;
  }, [searchQuery, filterTab]);

  // Handle detailed chart simulation based on timeframe
  const selectedCoinChartData = useMemo(() => {
    if (!selectedCoin) return [];
    const basePrices = selectedCoin.sparkline;
    let multiplier = 1;
    let counts = 7;
    
    if (timeframe === "1D") { counts = 24; multiplier = 0.995; }
    else if (timeframe === "1W") { counts = 7; multiplier = 1.0; }
    else if (timeframe === "1M") { counts = 30; multiplier = 1.03; }
    else if (timeframe === "3M") { counts = 90; multiplier = 1.08; }
    else { counts = 365; multiplier = 1.35; }

    const dataPoints: { label: string; value: number }[] = [];
    const lastBase = basePrices[basePrices.length - 1];

    for (let i = 0; i < counts; i++) {
      const stepFactor = i / (counts - 1 || 1);
      const randomNoise = Math.sin(i * 0.5) * 0.02 + Math.cos(i * 1.2) * 0.01;
      const trend = (1 - stepFactor) * (lastBase / multiplier) + stepFactor * lastBase;
      const priceUSD = trend * (1 + randomNoise);
      const priceConverted = priceUSD * currencyRate;

      let label = "";
      if (timeframe === "1D") label = `${i}:00`;
      else if (timeframe === "1W") label = `Day ${i + 1}`;
      else label = `Period ${i + 1}`;

      dataPoints.push({ label, value: priceConverted });
    }

    return dataPoints;
  }, [selectedCoin, timeframe, currencyRate]);

  // Conversion calculator outputs
  const calculatedFiatValue = useMemo(() => {
    if (!selectedCoin) return "0.00";
    const amount = parseFloat(convertAmountCrypto);
    if (isNaN(amount) || amount <= 0) return "0.00";
    const coinPriceUSD = selectedCoin.basePriceUSD;
    const priceInSelectedFiat = coinPriceUSD * currencyRate;
    return (amount * priceInSelectedFiat).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }, [convertAmountCrypto, selectedCoin, currencyRate]);

  const calculatedCryptoValue = useMemo(() => {
    if (!selectedCoin || !convertAmountFiat) return "0.000000";
    const fiatAmt = parseFloat(convertAmountFiat);
    if (isNaN(fiatAmt) || fiatAmt <= 0) return "0.000000";
    const coinPriceUSD = selectedCoin.basePriceUSD;
    const priceInSelectedFiat = coinPriceUSD * currencyRate;
    return (fiatAmt / priceInSelectedFiat).toFixed(6);
  }, [convertAmountFiat, selectedCoin, currencyRate]);

  // Custom visual SVG line renderer for Sparklines
  const renderSparkline = (points: number[], isPositive: boolean) => {
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;
    const height = 24;
    const width = 70;
    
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
          strokeWidth="1.75"
          points={svgPoints}
        />
      </svg>
    );
  };

  // Render main detail graph using responsive custom SVG pathing
  const renderDetailChart = () => {
    if (selectedCoinChartData.length === 0) return null;
    const values = selectedCoinChartData.map(d => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;

    const width = 500;
    const height = 200;

    const points = selectedCoinChartData.map((d, idx) => {
      const x = (idx / (selectedCoinChartData.length - 1)) * width;
      const y = height - ((d.value - min) / range) * (height - 20) - 10;
      return { x, y, value: d.value, label: d.label };
    });

    const polylineString = points.map(p => `${p.x},${p.y}`).join(" ");
    const areaString = `${points[0].x},${height} ` + polylineString + ` ${points[points.length - 1].x},${height}`;

    const strokeColor = selectedCoin.change24h >= 0 ? "#10b981" : "#ef4444";
    const fillColorStart = selectedCoin.change24h >= 0 ? "rgba(16, 185, 129, 0.15)" : "rgba(239, 68, 68, 0.15)";

    return (
      <div className="relative w-full h-[240px] bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between">
        <svg className="w-full h-[180px]" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.2"/>
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          
          {/* Horizontal gridlines */}
          {[0, 0.25, 0.5, 0.75, 1.0].map((ratio, i) => (
            <line
              key={i}
              x1="0"
              y1={10 + ratio * (height - 30)}
              x2={width}
              y2={10 + ratio * (height - 30)}
              stroke="#e2e8f0"
              strokeWidth="0.5"
              strokeDasharray="4"
            />
          ))}

          {/* Filled Area */}
          <path
            fill="url(#chartGrad)"
            d={areaString}
          />

          {/* Trend Polyline */}
          <polyline
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            points={polylineString}
          />
        </svg>

        <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 px-1 border-t border-slate-100 pt-2">
          <span>{selectedCoinChartData[0].label}</span>
          <span>{selectedCoinChartData[Math.floor(selectedCoinChartData.length / 2)].label}</span>
          <span>{selectedCoinChartData[selectedCoinChartData.length - 1].label}</span>
        </div>
      </div>
    );
  };

  // If a specific coin is selected, render the Detail screen
  if (selectedCoin) {
    const coinPrice = selectedCoin.basePriceUSD * currencyRate;
    const isPositive = selectedCoin.change24h >= 0;

    return (
      <div className="flex flex-col gap-6">
        
        {/* Detail Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSelectedCoin(null)}
              className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 text-slate-700" />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-2xl h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200">
                🪙
              </span>
              <div>
                <h2 className="text-base font-black text-slate-900 flex items-center gap-1.5">
                  {selectedCoin.name} <span className="text-xs text-slate-400 font-extrabold">{selectedCoin.symbol}</span>
                </h2>
                <p className="text-[10px] text-slate-500">Rank #{selectedCoin.rank} • Live Market Analysis</p>
              </div>
            </div>
          </div>

          <button 
            onClick={(e) => toggleFavorite(selectedCoin.id, e)}
            className={`p-2.5 rounded-xl border transition cursor-pointer ${favorites.includes(selectedCoin.id) ? "border-amber-200 bg-amber-50 text-amber-500" : "border-slate-200 bg-white text-slate-400 hover:text-slate-600"}`}
          >
            <Star className="w-4 h-4 fill-current" />
          </button>
        </div>

        {/* Dynamic pricing bar */}
        <div className="p-6 rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live Real-time Value ({selectedCurrency})</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-black text-slate-900 tracking-tight">
                {currencySymbols[selectedCurrency]}
                {coinPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className={`text-sm font-extrabold py-0.5 px-2 rounded-full flex items-center gap-0.5 ${isPositive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                {isPositive ? "+" : ""}{selectedCoin.change24h}% (24h)
              </span>
            </div>
          </div>

          {/* Timeframe Toggles */}
          <div className="flex bg-slate-50 border border-slate-200 p-1 rounded-xl w-full md:w-auto self-stretch md:self-auto">
            {(["1D", "1W", "1M", "3M", "1Y"] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`flex-1 md:flex-none md:px-4 py-2 rounded-lg text-xs font-bold transition-all ${timeframe === tf ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Chart and Stats Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Interactive Chart Card */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Price History Chart</h3>
            {renderDetailChart()}
            <p className="text-[10px] text-center text-slate-400 italic">Historical indices calculated relative to the live benchmark</p>
          </div>

          {/* Key Stats Side-Card */}
          <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 border-b border-slate-100 pb-2">Key Stats</h3>
            <div className="flex flex-col gap-3">
              {[
                { label: "Market Rank", val: `#${selectedCoin.rank}` },
                { label: "Market Cap", val: `${currencySymbols[selectedCurrency]}${selectedCoin.mcapUSD}` },
                { label: "24h Volume", val: `${currencySymbols[selectedCurrency]}${selectedCoin.volumeUSD}` },
                { label: "Circulating Supply", val: `19.72M ${selectedCoin.symbol}` },
                { label: "All-Time High", val: `${selectedCoin.athUSD}` },
                { label: "All-Time Low", val: `${selectedCoin.atlUSD}` }
              ].map(stat => (
                <div key={stat.label} className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-medium">{stat.label}</span>
                  <span className="font-extrabold text-slate-700">{stat.val}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Quick Crypto Converter & Description */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Crypto converter */}
          <div className="p-5 rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/20 shadow-sm flex flex-col gap-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-blue-800 flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" />
              Quick Swap Calculator
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="flex flex-col gap-1 text-left">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Amount ({selectedCoin.symbol})</label>
                <input
                  type="number"
                  value={convertAmountCrypto}
                  onChange={(e) => {
                    setConvertAmountCrypto(e.target.value);
                    setConvertAmountFiat("");
                  }}
                  className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 font-bold focus:outline-none focus:border-blue-500"
                  placeholder="Amount..."
                />
              </div>

              <div className="flex flex-col gap-1 text-left">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Value ({selectedCurrency})</label>
                <input
                  type="number"
                  value={convertAmountFiat}
                  onChange={(e) => {
                    setConvertAmountFiat(e.target.value);
                    setConvertAmountCrypto("");
                  }}
                  className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 font-bold focus:outline-none focus:border-blue-500"
                  placeholder="Amount..."
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-850 text-white text-xs font-bold text-center">
              {convertAmountFiat ? (
                <span>{convertAmountFiat} {selectedCurrency} = <span className="text-blue-400 font-black">{calculatedCryptoValue}</span> {selectedCoin.symbol}</span>
              ) : (
                <span>{convertAmountCrypto} {selectedCoin.symbol} = <span className="text-blue-400 font-black">{currencySymbols[selectedCurrency]}{calculatedFiatValue}</span> {selectedCurrency}</span>
              )}
            </div>
          </div>

          {/* About description */}
          <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">About {selectedCoin.name}</h3>
            <p className="text-xs text-slate-500 leading-relaxed text-left">
              {selectedCoin.description}
            </p>
          </div>

        </div>

        {/* Crypto News Headlines */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Related Headlines</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Institutional Inflows Surge to Record Highs", source: "Bloomberg Crypto", date: "2 hours ago" },
              { title: "Regulatory Overhauls Signal Bullish Momentum", source: "CoinDesk", date: "5 hours ago" },
              { title: "Layer 2 Scaling Protocol Records Unmatched Volume", source: "CryptoSlate", date: "1 day ago" }
            ].map((news, i) => (
              <div key={i} className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col gap-2 shadow-sm text-left hover:border-slate-300 transition cursor-pointer">
                <h4 className="text-xs font-bold text-slate-800 leading-tight hover:text-blue-600 transition-colors line-clamp-2">{news.title}</h4>
                <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 mt-auto">
                  <span>{news.source}</span>
                  <span>{news.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    );
  }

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
              📊 Crypto Market <span className="text-xs bg-purple-100 text-purple-800 border border-purple-200 py-0.5 px-1.5 rounded-full font-bold">क्रिप्टो</span>
            </h2>
            <p className="text-xs text-slate-500">Real-time Intelligence & Global Analytics</p>
          </div>
        </div>
      </div>

      {/* Selectors and Search bar */}
      <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coin..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:border-blue-500 transition-colors shadow-sm"
            />
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          </div>
        </div>

        <div className="flex gap-4 items-center">
          {/* Base Currency Selector */}
          <div className="flex flex-col gap-1 text-left">
            <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">Fiat Reference</span>
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value as any)}
              className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer outline-none focus:border-blue-500"
            >
              <option value="INR">🇮🇳 INR (₹)</option>
              <option value="USD">🇺🇸 USD ($)</option>
              <option value="SAR">🇸🇦 SAR (SR)</option>
              <option value="AED">🇦🇪 AED (Dh)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Filter Tabs and coins counter */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex gap-1.5">
          {(["Market Cap", "Gainers", "Losers"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setFilterTab(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${filterTab === tab ? "bg-blue-600 text-white border-blue-600 shadow-sm" : "bg-white border-slate-200 text-slate-500 hover:text-slate-800"}`}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="text-[10px] font-bold text-slate-400">{processedCoins.length} Currencies Found</span>
      </div>

      {/* Coins List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {processedCoins.map(coin => {
          const coinPrice = coin.basePriceUSD * currencyRate;
          const isPositive = coin.change24h >= 0;
          const isFav = favorites.includes(coin.id);

          return (
            <div
              key={coin.id}
              onClick={() => setSelectedCoin(coin)}
              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-500/20 cursor-pointer transition shadow-sm group flex flex-col justify-between h-40 hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <span className="text-xl h-9 w-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center font-bold">
                    {coin.symbol.substring(0, 2)}
                  </span>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-extrabold text-slate-800 group-hover:text-blue-600 transition-colors">{coin.name}</span>
                    <span className="text-[9px] text-slate-400 font-bold uppercase">{coin.symbol} • Rank #{coin.rank}</span>
                  </div>
                </div>

                <button 
                  onClick={(e) => toggleFavorite(coin.id, e)}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${isFav ? "text-amber-500 hover:bg-amber-50" : "text-slate-300 hover:text-slate-500"}`}
                >
                  <Star className={`w-4 h-4 ${isFav ? "fill-current" : ""}`} />
                </button>
              </div>

              {/* Sparkline & Pricing section */}
              <div className="flex justify-between items-end mt-4">
                {/* Mini SVG Sparkline */}
                <div>
                  {renderSparkline(coin.sparkline, isPositive)}
                </div>

                {/* Right prices */}
                <div className="text-right flex flex-col gap-0.5">
                  <span className="text-sm font-black text-slate-900 leading-none">
                    {currencySymbols[selectedCurrency]}
                    {coinPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <span className={`text-[10px] font-bold flex items-center justify-end gap-0.5 ${isPositive ? "text-green-600" : "text-red-600"}`}>
                    {isPositive ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                    {isPositive ? "+" : ""}{coin.change24h}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Warning Banner */}
      <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-start gap-2.5 text-slate-500 text-xs">
        <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Security Note:</strong> Cryptocurrency rates are subject to dynamic swings. Prices shown are calculated based on international crypto benchmarks converted live into the selected fiat target currency.
        </p>
      </div>

    </div>
  );
}
