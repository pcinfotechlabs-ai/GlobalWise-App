import React, { useState, useEffect } from "react";
import { Edit3, CheckCircle, ExternalLink, X, Shield, QrCode, User, Calendar, Briefcase, Globe } from "lucide-react";

export interface IqamaData {
  iqamaNumber: string;
  fullNameArabic: string;
  fullNameEnglish: string;
  expiryDateHijri: string;
  expiryDateGregorian: string;
  professionArabic: string;
  professionEnglish: string;
  nationalityArabic: string;
  nationalityEnglish: string;
  photoUrl: string;
}

const DEFAULT_IQAMA: IqamaData = {
  iqamaNumber: "2489102934",
  fullNameArabic: "محمد عبد الرحمن خان",
  fullNameEnglish: "MOHAMMED ABDUL RAHMAN KHAN",
  expiryDateHijri: "1448/04/15",
  expiryDateGregorian: "2026-11-20",
  professionArabic: "مهندس برمجيات",
  professionEnglish: "Software Engineer",
  nationalityArabic: "هندي",
  nationalityEnglish: "Indian",
  photoUrl: ""
};

export default function SaudiDigitalID() {
  const [data, setData] = useState<IqamaData>(() => {
    const saved = localStorage.getItem("globalwise_iqama_data");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_IQAMA;
      }
    }
    return DEFAULT_IQAMA;
  });

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [form, setForm] = useState<IqamaData>(data);

  useEffect(() => {
    localStorage.setItem("globalwise_iqama_data", JSON.stringify(data));
  }, [data]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setData(form);
    setIsEditOpen(false);
  };

  return (
    <div className="w-full">
      {/* Widget Container on Home */}
      <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-sm text-left">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">🇸🇦</span>
            <div>
              <h3 className="text-sm font-bold text-slate-800">Saudi Digital Resident Identity</h3>
              <p className="text-[11px] text-slate-400">Absher Resident Document</p>
            </div>
          </div>
          <button
            id="edit-iqama-btn"
            onClick={() => {
              setForm(data);
              setIsEditOpen(true);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-bold hover:bg-emerald-100 transition cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit ID
          </button>
        </div>

        {/* Digital Document Preview Card */}
        <div 
          onClick={() => setIsViewOpen(true)}
          className="rounded-2xl border-2 border-emerald-600/30 bg-gradient-to-b from-emerald-50/40 via-white to-emerald-50/20 p-4 cursor-pointer hover:border-emerald-500 transition relative overflow-hidden group shadow-sm"
        >
          {/* Decorative watermark / emblem */}
          <div className="absolute right-4 top-2 text-6xl text-emerald-900/5 font-serif select-none pointer-events-none">
            ⚔️🌴
          </div>

          {/* Top row of card */}
          <div className="flex items-start justify-between border-b border-emerald-100 pb-2.5 mb-3">
            <div>
              <span className="text-[11px] font-bold text-emerald-800">هوية مقيم</span>
              <p className="text-[9px] text-slate-400">(Resident Identity) • نسخة رقم: 1</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-emerald-900">المملكة العربية السعودية</span>
              <p className="text-[9px] text-slate-500">وزارة الداخلية</p>
            </div>
          </div>

          {/* Details row */}
          <div className="flex items-center gap-3.5">
            {/* Avatar Photo */}
            <div className="w-16 h-20 rounded-xl bg-slate-100 border border-emerald-300 flex flex-col items-center justify-center overflow-hidden shrink-0 shadow-inner">
              {data.photoUrl ? (
                <img src={data.photoUrl} alt="Photo" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center text-slate-400">
                  <User className="w-7 h-7 text-emerald-600/60" />
                  <span className="text-[8px] font-semibold mt-1 uppercase text-slate-400">PHOTO</span>
                </div>
              )}
            </div>

            {/* Field values */}
            <div className="flex-1 space-y-1 text-xs">
              <div className="flex justify-between items-baseline">
                <span className="text-[10px] text-slate-400 font-medium">Iqama / ID No:</span>
                <span className="font-mono font-bold text-slate-800 text-[11px] tracking-wider">{data.iqamaNumber}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-[10px] text-slate-400 font-medium">Expiry Date:</span>
                <span className="font-semibold text-slate-700 text-[11px]">{data.expiryDateHijri} ({data.expiryDateGregorian})</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-[10px] text-slate-400 font-medium">Job / Profession:</span>
                <span className="font-semibold text-slate-700 text-[11px] truncate max-w-[130px]">{data.professionEnglish}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-[10px] text-slate-400 font-medium">Nationality:</span>
                <span className="font-semibold text-slate-700 text-[11px]">{data.nationalityEnglish}</span>
              </div>
            </div>
          </div>

          {/* Bottom status strip */}
          <div className="mt-3 pt-2.5 border-t border-emerald-100 flex items-center justify-between text-[11px]">
            <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Card Ready • Add Details
            </span>
            <span className="text-emerald-700 font-bold group-hover:underline flex items-center gap-1">
              View Document &rarr;
            </span>
          </div>
        </div>
      </div>

      {/* EDIT MODAL */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xl">🇸🇦</span>
                <h3 className="font-bold text-slate-800 text-base">Edit Resident ID (هوية مقيم)</h3>
              </div>
              <button onClick={() => setIsEditOpen(false)} className="p-1 rounded-full text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-500 font-bold mb-1">Iqama / Resident ID Number (رقم الإقامة)</label>
                <input
                  type="text"
                  maxLength={10}
                  value={form.iqamaNumber}
                  onChange={(e) => setForm({ ...form, iqamaNumber: e.target.value })}
                  placeholder="e.g. 2489102934"
                  className="w-full p-3 rounded-xl border border-slate-200 font-mono text-sm focus:outline-none focus:border-emerald-600"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-500 font-bold mb-1">Full Name (English)</label>
                  <input
                    type="text"
                    value={form.fullNameEnglish}
                    onChange={(e) => setForm({ ...form, fullNameEnglish: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 font-bold mb-1">الاسم الكامل (عربي)</label>
                  <input
                    type="text"
                    value={form.fullNameArabic}
                    dir="rtl"
                    onChange={(e) => setForm({ ...form, fullNameArabic: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-500 font-bold mb-1">Expiry Date (Hijri - هجري)</label>
                  <input
                    type="text"
                    value={form.expiryDateHijri}
                    onChange={(e) => setForm({ ...form, expiryDateHijri: e.target.value })}
                    placeholder="1448/04/15"
                    className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 font-bold mb-1">Expiry Date (Gregorian)</label>
                  <input
                    type="date"
                    value={form.expiryDateGregorian}
                    onChange={(e) => setForm({ ...form, expiryDateGregorian: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-500 font-bold mb-1">Profession (English)</label>
                  <input
                    type="text"
                    value={form.professionEnglish}
                    onChange={(e) => setForm({ ...form, professionEnglish: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 font-bold mb-1">المهنة (عربي)</label>
                  <input
                    type="text"
                    value={form.professionArabic}
                    dir="rtl"
                    onChange={(e) => setForm({ ...form, professionArabic: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-500 font-bold mb-1">Nationality</label>
                  <input
                    type="text"
                    value={form.nationalityEnglish}
                    onChange={(e) => setForm({ ...form, nationalityEnglish: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 font-bold mb-1">الجنسية</label>
                  <input
                    type="text"
                    value={form.nationalityArabic}
                    dir="rtl"
                    onChange={(e) => setForm({ ...form, nationalityArabic: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-md shadow-emerald-600/20"
                >
                  Save ID Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FULL DOCUMENT VIEW MODAL */}
      {isViewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-emerald-200 relative overflow-hidden">
            <button
              onClick={() => setIsViewOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Official Absher Document Header */}
            <div className="text-center border-b-2 border-emerald-600/30 pb-3 mb-4">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-2xl">🇸🇦</span>
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-800">
                  Kingdom of Saudi Arabia • وزارة الداخلية
                </span>
              </div>
              <h2 className="text-lg font-black text-emerald-950">هوية مقيم • Digital Resident Identity</h2>
              <p className="text-[10px] text-slate-500 font-mono">Absher Digital Document Platform</p>
            </div>

            {/* Document Card Layout */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50/80 via-white to-emerald-50/30 border border-emerald-300 shadow-inner relative">
              <div className="flex gap-4 items-start">
                <div className="w-20 h-26 rounded-xl border-2 border-emerald-500 bg-slate-100 flex flex-col items-center justify-center overflow-hidden shrink-0 shadow">
                  {data.photoUrl ? (
                    <img src={data.photoUrl} alt="Photo" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-10 h-10 text-emerald-600" />
                  )}
                  <span className="text-[8px] font-bold text-emerald-800 mt-1">VERIFIED</span>
                </div>

                <div className="flex-1 space-y-1.5 text-left">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400">Name</span>
                    <p className="text-xs font-extrabold text-slate-900">{data.fullNameEnglish}</p>
                    <p className="text-xs font-bold text-emerald-800" dir="rtl">{data.fullNameArabic}</p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400">Iqama ID No</span>
                    <p className="text-sm font-black font-mono text-emerald-900 tracking-wider">{data.iqamaNumber}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] text-left border-t border-emerald-100 pt-3">
                <div>
                  <span className="text-[9px] text-slate-400 block font-semibold">Profession / المهنة</span>
                  <span className="font-bold text-slate-800">{data.professionEnglish}</span>
                  <span className="text-[10px] text-emerald-800 block" dir="rtl">{data.professionArabic}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 block font-semibold">Nationality / الجنسية</span>
                  <span className="font-bold text-slate-800">{data.nationalityEnglish}</span>
                  <span className="text-[10px] text-emerald-800 block" dir="rtl">{data.nationalityArabic}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 block font-semibold">Expiry Date (Hijri)</span>
                  <span className="font-mono font-bold text-slate-800">{data.expiryDateHijri}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 block font-semibold">Expiry Date (Gregorian)</span>
                  <span className="font-mono font-bold text-slate-800">{data.expiryDateGregorian}</span>
                </div>
              </div>

              {/* Barcode representation */}
              <div className="mt-4 pt-3 border-t border-dashed border-emerald-200 text-center">
                <div className="h-8 bg-slate-900 rounded flex items-center justify-around px-2 text-[7px] text-white/50 tracking-widest font-mono">
                  ||||| | |||| ||| |||||| || ||||| |||| ||||| ||| |||| ||||||
                </div>
                <p className="text-[9px] font-mono text-slate-400 mt-1">DOC ID: {data.iqamaNumber}-2026-ABSHER</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs">
              <a
                href="https://www.absher.sa"
                target="_blank"
                rel="noreferrer"
                className="text-emerald-700 font-bold hover:underline flex items-center gap-1"
              >
                Absher Portal <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setIsViewOpen(false)}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700"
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
