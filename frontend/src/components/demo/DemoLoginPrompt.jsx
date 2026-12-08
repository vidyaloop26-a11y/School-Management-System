import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, ArrowRight, X } from "lucide-react";

// Listens for writes attempted while browsing the public demo and asks the
// visitor to sign in. Mounted once at the app root.
export default function DemoLoginPrompt() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("This is a read-only demo. Sign in to make changes.");
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (event) => {
      const detail = event?.detail || {};
      if (detail.message) setMessage(detail.message);
      setOpen(true);
    };
    window.addEventListener("vidyaloop:login-required", handler);
    return () => window.removeEventListener("vidyaloop:login-required", handler);
  }, []);

  if (!open) return null;

  const goToLogin = () => {
    setOpen(false);
    navigate("/login", { state: { from: { pathname: window.location.pathname } } });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-md rounded-3xl border border-white/80 bg-white p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="h-12 w-12 rounded-2xl bg-[#e6f4fb] grid place-items-center shrink-0">
            <Lock className="h-6 w-6 text-[#0c6a99]" />
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="h-8 w-8 grid place-items-center rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2 className="mt-5 font-display text-xl font-bold text-slate-900">Sign in to make changes</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-slate-500">
          {message} You can keep exploring every module with sample data — students, staff, fees, attendance and more.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={goToLogin}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#29ABE2] hover:bg-[#0e7fb1] px-5 py-3 text-sm font-semibold text-white transition"
          >
            Sign In <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="flex-1 rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
          >
            Keep exploring
          </button>
        </div>
      </div>
    </div>
  );
}
