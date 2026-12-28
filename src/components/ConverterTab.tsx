import { useState } from "react";
import { Bell, ArrowLeftRight, X, RefreshCw, ArrowRight, History, Copy, Check, Percent } from "lucide-react";
import { Translation, ThemePalette, ConversionHistoryItem } from "../types";
import { CURRENCY_DETAILS } from "../data";

interface ConverterTabProps {
  t: Translation;
  palette: ThemePalette;
  fromCurrency: string;
  setFromCurrency: (c: string) => void;
  toCurrency: string;
  setToCurrency: (c: string) => void;
  inputAmount: string;
  setInputAmount: (a: string) => void;
  computedRate: number;
  convertedVal: string;
  isFetching: boolean;
  handleConvert: () => void;
  handleSwap: () => void;
  decimalPrecision: number;
  conversionHistory: ConversionHistoryItem[];
  onOpenAlertSettings: () => void;
}

export default function ConverterTab({ 
  t, palette, fromCurrency, setFromCurrency, toCurrency, setToCurrency,
  inputAmount, setInputAmount, computedRate, convertedVal, isFetching,
  handleConvert, handleSwap, decimalPrecision, conversionHistory, onOpenAlertSettings
}: ConverterTabProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!convertedVal || convertedVal === "0.00") return;
    navigator.clipboard.writeText(convertedVal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const presets = [50, 100, 500, 1000, 5000];
  const inverseRate = computedRate > 0 ? (1 / computedRate) : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* Main Workspace (Left Column) */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        <div className={`p-6 md:p-8 rounded-3xl border ${palette.cardBg} shadow-sm flex flex-col gap-6 relative overflow-hidden`}>
          
          {/* Ambient background glow */}
          <span className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-blue-500/5 blur-3xl pointer-events-none"></span>
          
          <div className="flex items-center justify-between z-10">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <span>{t.converter}</span>
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-bold animate-pulse">
                  Live
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">Convert currencies instantly with micro-second accuracy</p>
            </div>
            <button 
              id="set-alert-btn"
              onClick={onOpenAlertSettings}
              className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-amber-600 hover:bg-slate-100 flex items-center gap-1.5 transition text-xs font-bold shadow-sm cursor-pointer animate-none"
            >
              <Bell className="w-4 h-4" />
              <span>{t.setAlert}</span>
            </button>
          </div>

          {/* New Interactive Dual Card Stack */}
          <div className="flex flex-col gap-2 relative z-10">
            
            {/* From Panel */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-colors flex flex-col gap-3 shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span className="uppercase tracking-wider">{t.from}</span>
                <span className="truncate max-w-[200px] text-slate-600">
                  {CURRENCY_DETAILS[fromCurrency]?.name}
                </span>
              </div>
              
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl px-3 py-2 transition shadow-sm">
                  <span className="text-xl">{CURRENCY_DETAILS[fromCurrency]?.flag}</span>
                  <select 
                    id="from-currency-select"
                    value={fromCurrency} 
                    onChange={(e) => setFromCurrency(e.target.value)}
                    className="bg-transparent text-slate-800 font-bold text-sm focus:outline-none cursor-pointer pr-1"
                  >
                    {Object.keys(CURRENCY_DETAILS).map(code => (
                      <option key={code} value={code} className="bg-white text-slate-800">
                        {code}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex-1 flex items-center justify-end gap-1.5">
                  <span className="text-xl font-bold text-slate-400">
                    {CURRENCY_DETAILS[fromCurrency]?.sign}
                  </span>
                  <input 
                    id="amount-input-field"
                    type="number"
                    value={inputAmount}
                    onChange={(e) => setInputAmount(e.target.value)}
                    className="bg-transparent text-slate-900 font-black text-3xl text-right outline-none w-full max-w-[200px] md:max-w-[300px]"
                    placeholder="0.00"
                  />
                  {inputAmount && (
                    <button 
                      id="clear-amount-btn"
                      onClick={() => setInputAmount("")}
                      className="p-1 rounded-md hover:bg-slate-100 text-slate-400 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Middle Row with Floating Swap Button */}
            <div className="relative h-1 w-full flex items-center justify-center z-20">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dashed border-slate-200"></div>
              </div>
              <button 
                id="swap-currencies-btn"
                onClick={handleSwap}
                className="absolute p-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-blue-600 hover:text-blue-700 transition-all active:scale-90 duration-300 shadow-md flex items-center justify-center cursor-pointer"
              >
                <ArrowLeftRight className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* To Panel */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-colors flex flex-col gap-3 shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span className="uppercase tracking-wider">{t.to}</span>
                <span className="truncate max-w-[200px] text-slate-600">
                  {CURRENCY_DETAILS[toCurrency]?.name}
                </span>
              </div>
              
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl px-3 py-2 transition shadow-sm">
                  <span className="text-xl">{CURRENCY_DETAILS[toCurrency]?.flag}</span>
                  <select 
                    id="to-currency-select"
                    value={toCurrency} 
                    onChange={(e) => setToCurrency(e.target.value)}
                    className="bg-transparent text-slate-800 font-bold text-sm focus:outline-none cursor-pointer pr-1"
                  >
                    {Object.keys(CURRENCY_DETAILS).map(code => (
                      <option key={code} value={code} className="bg-white text-slate-800">
                        {code}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex-1 flex items-center justify-end gap-1.5 relative">
                  <span className="text-xl font-bold text-slate-400">
                    {CURRENCY_DETAILS[toCurrency]?.sign}
                  </span>
                  <div className="text-blue-600 font-black text-3xl text-right truncate select-all">
                    {convertedVal}
                  </div>
                  {parseFloat(inputAmount) > 0 && (
                    <button 
                      id="copy-converted-val-btn"
                      onClick={handleCopy}
                      title="Copy converted value"
                      className="p-1.5 ml-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition shadow-sm flex items-center justify-center cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Quick Preset Buttons */}
          <div className="flex flex-wrap items-center gap-2 z-10">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mr-1">Quick Presets:</span>
            {presets.map(preset => (
              <button
                id={`preset-btn-${preset}`}
                key={preset}
                onClick={() => setInputAmount(preset.toString())}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 hover:border-blue-500/30 hover:bg-slate-100 hover:text-slate-900 transition shadow-sm cursor-pointer"
              >
                +{CURRENCY_DETAILS[fromCurrency]?.sign || ""}{preset.toLocaleString()}
              </button>
            ))}
          </div>

          {/* Smart Fee Estimator Breakdown */}
          {(() => {
            const cardSurcharge = Number(localStorage.getItem("globalwise_card_surcharge")) || 1.5;
            const bankMarkup = Number(localStorage.getItem("globalwise_bank_markup")) || 0.5;
            const parsedAmt = parseFloat(inputAmount);
            if ((cardSurcharge > 0 || bankMarkup > 0) && parsedAmt > 0) {
              const surchargeAmt = parsedAmt * (cardSurcharge / 100);
              const markupAmt = parsedAmt * (bankMarkup / 100);
              const netPayable = parsedAmt + surchargeAmt + markupAmt;
              return (
                <div className="p-4 rounded-2xl bg-blue-50/40 border border-blue-500/10 text-left flex flex-col gap-2 mt-1 z-10 shadow-sm">
                  <div className="flex items-center justify-between text-xs font-extrabold text-slate-800">
                    <span className="flex items-center gap-1.5 text-blue-800">
                      <Percent className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
                      <span>Surcharge & Markup Breakdown</span>
                    </span>
                    <span className="text-[9px] bg-blue-100 border border-blue-200 text-blue-700 px-1.5 py-0.5 rounded-full uppercase font-black tracking-wider">
                      Fees Estimator
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-1 text-[11px] font-semibold text-slate-600">
                    <div className="flex flex-col">
                      <span className="text-slate-400">Card Fee ({cardSurcharge}%)</span>
                      <span className="font-extrabold text-slate-800 mt-0.5">
                        {CURRENCY_DETAILS[fromCurrency]?.sign || ""}{surchargeAmt.toFixed(2)} {fromCurrency}
                      </span>
                    </div>
                    
                    <div className="flex flex-col">
                      <span className="text-slate-400">Bank Spread ({bankMarkup}%)</span>
                      <span className="font-extrabold text-slate-800 mt-0.5">
                        {CURRENCY_DETAILS[fromCurrency]?.sign || ""}{markupAmt.toFixed(2)} {fromCurrency}
                      </span>
                    </div>

                    <div className="flex flex-col col-span-2 md:col-span-1 border-t md:border-t-0 md:border-l border-slate-200 md:pl-3 pt-2 md:pt-0">
                      <span className="text-blue-600 font-extrabold">Net Payable Cost</span>
                      <span className="font-black text-slate-900 mt-0.5">
                        {CURRENCY_DETAILS[fromCurrency]?.sign || ""}{netPayable.toFixed(2)} {fromCurrency}
                      </span>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })()}

          {/* Interactive Live Rate Hub */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-50 to-slate-100/50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 z-10 shadow-inner">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400">Current Reference Exchange Indices</span>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <span className="px-1.5 py-0.5 rounded bg-slate-200/50 text-[10px]">1 {fromCurrency}</span>
                <span className="text-slate-400">=</span>
                <span className="text-blue-600 font-extrabold">{computedRate.toFixed(decimalPrecision)} {toCurrency}</span>
              </div>
            </div>
            {inverseRate > 0 && (
              <div className="flex flex-col md:items-end gap-1">
                <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400">Inverse Conversion Reference</span>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                  <span className="px-1.5 py-0.5 rounded bg-slate-200/50 text-[10px]">1 {toCurrency}</span>
                  <span className="text-slate-400">=</span>
                  <span>{inverseRate.toFixed(decimalPrecision)} {fromCurrency}</span>
                </div>
              </div>
            )}
          </div>

          {/* Computation Actions */}
          <div className="flex gap-3 mt-1 z-10">
            <button 
              id="clear-all-btn"
              onClick={() => setInputAmount("")}
              className="flex-1 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-sm font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer"
            >
              {t.clear}
            </button>
            <button 
              id="convert-submit-btn"
              onClick={handleConvert}
              disabled={isFetching || !inputAmount || parseFloat(inputAmount) <= 0}
              className={`flex-[2] py-3.5 rounded-2xl ${palette.btnAccent} font-bold text-sm shadow-md transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:pointer-events-none disabled:active:scale-100`}
            >
              {isFetching ? (
                <span className="h-5 w-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  <span>{t.convert} (Add to History)</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* History Panel (Right Column) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        <div className={`p-6 rounded-3xl border ${palette.cardBg} shadow-sm flex flex-col gap-4 min-h-[440px]`}>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <History className="w-5 h-5 text-blue-600" />
            {t.history}
          </h3>
          
          <div className="flex flex-col gap-3 overflow-y-auto max-h-[420px] pr-1">
            {conversionHistory.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <p className="text-sm">{t.emptyHistory}</p>
              </div>
            ) : (
              conversionHistory.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3 group hover:border-slate-300 transition shadow-sm"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <span>{CURRENCY_DETAILS[item.from]?.flag} {item.amount} {item.from}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                    </div>
                    <span className="text-sm font-black text-slate-800">
                      {CURRENCY_DETAILS[item.to]?.flag} {item.converted} {item.to}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400">{item.date}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
