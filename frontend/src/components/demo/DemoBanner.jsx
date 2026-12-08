import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, X } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

// Shown across the app when a visitor is exploring without an account.
export default function DemoBanner() {
  const { isDemo } = useAuth();
  const [hidden, setHidden] = useState(false);

  if (!isDemo || hidden) return null;

  return (
    <div className="mb-5 flex items-center gap-3 rounded-2xl border border-[#c9e7f5] bg-gradient-to-r from-[#eef9fe] to-[#f7fcff] px-4 py-3 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset]">
      <div className="hidden sm:grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#29ABE2] border border-[#d9eef8]">
        <Sparkles className="h-4.5 w-4.5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[12.5px] font-bold text-[#0c6a99]">Demo mode · sample data</div>
        <div className="text-[11.5px] text-slate-500 leading-snug">
          Explore every feature freely. Sign in to create, edit, save or manage real records.
        </div>
      </div>
      <Link
        to="/login"
        className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#29ABE2] hover:bg-[#0e7fb1] px-3.5 py-2 text-[11.5px] font-semibold text-white transition"
      >
        Sign In <ArrowRight className="h-3.5 w-3.5" />
      </Link>
      <button
        onClick={() => setHidden(true)}
        aria-label="Dismiss demo banner"
        className="shrink-0 h-7 w-7 grid place-items-center rounded-full text-slate-400 hover:text-slate-600 hover:bg-white/70 transition"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
