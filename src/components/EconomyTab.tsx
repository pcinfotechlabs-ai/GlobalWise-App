import { useState, useMemo } from "react";
import { Translation, ThemePalette } from "../types";
import { PREDEFINED_ECONOMIES } from "../data";

interface EconomyTabProps {
  t: Translation;
  palette: ThemePalette;
}

export default function EconomyTab({ t, palette }: EconomyTabProps) {
  const [selectedEconomy, setSelectedEconomy] = useState("India");

  const eco = useMemo(() => PREDEFINED_ECONOMIES[selectedEconomy], [selectedEconomy]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* Country Selection Dropdown (Now full-width selector at the top) */}
      <div className="lg:col-span-12 flex flex-col gap-2">
        <label htmlFor="country-select-dropdown" className="text-xs font-extrabold text-slate-500 uppercase tracking-widest px-1">
          Select Country / देश चुनें
        </label>
        <select
          id="country-select-dropdown"
          value={selectedEconomy}
          onChange={(e) => setSelectedEconomy(e.target.value)}
          className="w-full p-4 rounded-2xl border border-slate-200 bg-white text-slate-800 font-extrabold focus:outline-none focus:border-blue-500 transition shadow-sm cursor-pointer text-base"
        >
          {Object.keys(PREDEFINED_ECONOMIES).map(name => {
            const item = PREDEFINED_ECONOMIES[name];
            return (
              <option key={name} value={name}>
                {item.flag} {item.name}
              </option>
            );
          })}
        </select>
      </div>

      {/* Economy Intelligence Analytics Workspace */}
      <div className="lg:col-span-12">
        <div className={`p-6 rounded-3xl border ${palette.cardBg} shadow-sm flex flex-col gap-6`}>
          
          <div className="flex items-center gap-4">
            <span className="text-4xl h-14 w-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-sm">
              {eco.flag}
            </span>
            <div>
              <h2 className="text-2xl font-black text-slate-900">{eco.name}</h2>
              <p className="text-xs text-slate-500 leading-none">Macro Economic Intelligence Quotient</p>
            </div>
          </div>

          {/* Data Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* GDP Card */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition shadow-sm flex flex-col gap-1.5">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{t.gdp}</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-2xl font-black text-slate-900">${eco.gdpNominal.toFixed(1)} B</span>
                <span className="text-xs font-semibold py-0.5 px-2 rounded bg-blue-50 text-blue-600 border border-blue-200">
                  Rank #{eco.gdpNominalRank}
                </span>
              </div>
            </div>

            {/* Debt to GDP Ratio */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition shadow-sm flex flex-col gap-1.5">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{t.debtGdp}</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-2xl font-black text-slate-900">{eco.totalDebtRatioOfGdp.toFixed(1)}%</span>
                <span className="text-xs font-semibold py-0.5 px-2 rounded bg-red-50 text-red-600 border border-red-200">
                  Debt Rank #{eco.totalDebtRank}
                </span>
              </div>
            </div>

            {/* Gold Reserves */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition shadow-sm flex flex-col gap-1.5">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{t.goldRes}</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-2xl font-black text-slate-900">{eco.goldReserves.toFixed(1)} Tons</span>
                <span className="text-xs font-semibold py-0.5 px-2 rounded bg-amber-50 text-amber-600 border border-amber-200">
                  Rank #{eco.goldReservesRank}
                </span>
              </div>
            </div>

            {/* Foreign reserves */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition shadow-sm flex flex-col gap-1.5">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{t.foreignRes}</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-2xl font-black text-slate-900">${eco.foreignReserves.toFixed(1)} B</span>
                <span className="text-xs font-semibold py-0.5 px-2 rounded bg-green-50 text-green-600 border border-green-200">
                  Rank #{eco.foreignReservesRank}
                </span>
              </div>
            </div>

            {/* Population */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition shadow-sm flex flex-col gap-1.5">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{t.population}</span>
              <div className="mt-1">
                <span className="text-2xl font-black text-slate-900">{(eco.population / 10).toFixed(2)} Cr</span>
              </div>
            </div>

            {/* Debt Per Capita */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition shadow-sm flex flex-col gap-1.5">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{t.debtCapita}</span>
              <div className="mt-1">
                <span className="text-2xl font-black text-slate-900">${eco.debtPerCapita.toLocaleString()}</span>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
