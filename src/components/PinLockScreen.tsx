import { useState } from "react";
import { Lock, Delete } from "lucide-react";
import { Translation } from "../types";

interface PinLockScreenProps {
  t: Translation;
  correctPin: string;
  onUnlockSuccess: () => void;
}

export default function PinLockScreen({ t, correctPin, onUnlockSuccess }: PinLockScreenProps) {
  const [enteredPin, setEnteredPin] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handlePress = (digit: string) => {
    if (enteredPin.length < 4) {
      const nextVal = enteredPin + digit;
      setEnteredPin(nextVal);
      setErrorMessage("");
      if (nextVal.length === 4) {
        if (nextVal === correctPin) {
          onUnlockSuccess();
        } else {
          setErrorMessage(t.wrongPin);
          setEnteredPin("");
        }
      }
    }
  };

  const handleBackspace = () => {
    if (enteredPin.length > 0) {
      setEnteredPin(prev => prev.slice(0, -1));
      setErrorMessage("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-950">
      <div className="w-full max-w-md p-8 rounded-3xl glassmorphic border border-slate-800 text-center flex flex-col items-center shadow-2xl">
        
        <div className="relative mb-5">
          <div className="w-20 h-20 rounded-3xl overflow-hidden bg-white/95 border-2 border-slate-700/50 flex items-center justify-center p-2 shadow-xl shadow-cyan-500/10">
            <img 
              src="/logo.png" 
              alt="Global Wise" 
              className="w-full h-full object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shadow-md">
            <Lock className="w-4 h-4" />
          </div>
        </div>

        <h2 className="text-xl font-bold text-white mb-1">{t.enterPin}</h2>
        <p className="text-xs text-slate-400 max-w-xs leading-relaxed mb-6">{t.pinDesc}</p>

        <div className="flex justify-center gap-4 mb-8">
          {[0, 1, 2, 3].map((i) => {
            const isFilled = i < enteredPin.length;
            return (
              <div 
                key={i} 
                className={`w-4.5 h-4.5 rounded-full border-2 transition-all duration-150 ${isFilled ? "bg-premium-cyberCyan border-premium-cyberCyan scale-110" : "border-slate-800 bg-transparent"}`}
              />
            );
          })}
        </div>

        {errorMessage && (
          <p className="text-xs font-bold text-premium-crimson mb-6 animate-pulse">{errorMessage}</p>
        )}

        <div className="grid grid-cols-3 gap-4 w-full max-w-xs mb-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button 
              id={`pin-btn-${num}`}
              key={num}
              onClick={() => handlePress(num.toString())}
              className="p-4 rounded-full bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 text-lg font-bold text-white transition active:scale-90"
            >
              {num}
            </button>
          ))}
          <div />
          <button 
            id="pin-btn-0"
            onClick={() => handlePress("0")}
            className="p-4 rounded-full bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 text-lg font-bold text-white transition active:scale-90"
          >
            0
          </button>
          <button 
            id="pin-btn-del"
            onClick={handleBackspace}
            className="p-4 rounded-full bg-slate-900/40 border border-slate-800 hover:bg-slate-900 text-slate-400 flex items-center justify-center transition active:scale-90"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>
        
        <p className="text-[10px] text-slate-500 mt-2">{t.pinHint}</p>
      </div>
    </div>
  );
}
