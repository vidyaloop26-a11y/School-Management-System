import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronRight, LogOut, Menu } from "lucide-react";
import { NAV } from "@/lib/mockData";
import { useAuth, ROLES } from "@/lib/AuthContext";

function BrandMark() {
  return (
    <div className="flex items-center gap-2.5 px-2 py-1">
      <div className="relative">
        <div className="h-9 w-9 rounded-xl bg-white border border-[#dbeaf3] shadow-sm grid place-items-center">
          <span className="font-display font-bold text-[#29ABE2] text-lg leading-none">V</span>
        </div>
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#29ABE2] ring-2 ring-white" />
      </div>
      <div className="leading-tight">
        <div className="font-display font-bold text-[17px] text-slate-900 tracking-tight">
          Vidya<span className="text-[#29ABE2]">loop</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.14em] text-slate-400">School OS</div>
      </div>
    </div>
  );
}

function NavItem({ item, onClose }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.path}
      end={item.path === "/"}
      onClick={onClose}
      data-testid={`nav-${item.key}`}
      className={({ isActive }) =>
        `nav-item flex items-center gap-3 rounded-lg px-3 py-2 text-[13.5px] text-slate-600 ${isActive ? "active font-medium" : ""}`
      }
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
      <span className="truncate">{item.label}</span>
    </NavLink>
  );
}

function Group({ label, items, defaultOpen = true, onClose }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="mb-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        data-testid={`sidebar-group-${label.toLowerCase()}`}
        className="w-full flex items-center justify-between px-3 pt-3 pb-1.5 text-[10px] tracking-[0.16em] font-semibold text-slate-400 hover:text-slate-600"
      >
        <span>{label}</span>
        <ChevronRight className={`h-3.5 w-3.5 chev ${open ? "open" : ""}`} />
      </button>
      {open && (
        <div className="flex flex-col gap-0.5 px-2">
          {items.map((it) => <NavItem key={it.key} item={it} onClose={onClose} />)}
        </div>
      )}
    </div>
  );
}

const ALL_KEYS = [
  "dashboard", "schools", "students", "staff", "timetable", "attendance",
  "examination", "syllabus", "diary", "homework", "communication", "gallery",
  "events", "fees", "transport", "library", "inventory", "frontoffice", "hostel",
  "admissions", "payroll", "income", "certificates", "leave", "copycheck", "tasks",
  "idcard", "support", "settings",
];

const ROLE_VISIBILITY = {
  [ROLES.SUPER_ADMIN]: new Set([...ALL_KEYS]),
  [ROLES.SCHOOL_ADMIN]: new Set(ALL_KEYS.filter((k) => k !== "schools" && k !== "support")),
  [ROLES.PARENT]: new Set(["dashboard", "fees", "homework", "diary", "leave", "events", "communication"]),
};

// Duty-keyed nav for role:"staff" accounts — a staff member sees the modules
// their duties unlock. Admins bypass this via ROLE_VISIBILITY.
const DUTY_NAV = [
  { duty: "teacher", keys: ["dashboard", "students", "timetable", "attendance", "examination", "certificates", "leave", "diary", "homework", "communication"] },
  { duty: "principal", keys: ["dashboard", "timetable", "attendance", "examination", "leave", "communication"] },
  { duty: "vicePrincipal", keys: ["dashboard", "timetable", "attendance", "examination", "leave", "communication"] },
  { duty: "hod", keys: ["dashboard", "timetable", "examination", "leave", "communication"] },
  { duty: "examCoordinator", keys: ["dashboard", "examination", "certificates", "timetable"] },
  { duty: "accountant", keys: ["dashboard", "fees", "payroll", "income"] },
  { duty: "frontOffice", keys: ["dashboard", "admissions", "idcard", "leave"] },
  { duty: "librarian", keys: ["dashboard", "library"] },
  { duty: "transportIncharge", keys: ["dashboard", "transport"] },
  { duty: "warden", keys: ["dashboard", "attendance"] },
  { duty: "hrManager", keys: ["dashboard", "staff", "payroll", "leave"] },
  { duty: "admissionsOfficer", keys: ["dashboard", "admissions"] },
  { duty: "itAdmin", keys: ["dashboard", "settings"] },
];

function visibleKeysFor(user) {
  if (!user) return null;
  const byRole = ROLE_VISIBILITY[user.role];
  if (byRole) return byRole;
  if (user.role === ROLES.STAFF) {
    const held = Array.isArray(user.duties) ? user.duties : [];
    const keys = new Set();
    for (const entry of DUTY_NAV) {
      if (held.includes(entry.duty)) entry.keys.forEach((k) => keys.add(k));
    }
    return keys;
  }
  return null; // unknown role → show everything (server still enforces)
}

export default function Sidebar({ mobileOpen = false, onClose = () => {} }) {
  useLocation();
  const { user, logout, isDemo } = useAuth();

  const allow = (key) => {
    // Public demo surfaces every module so visitors can inspect the whole product.
    if (isDemo) return true;
    if (!user) return false;
    const allowed = visibleKeysFor(user);
    return allowed ? allowed.has(key) : true;
  };

  const handleLogout = async () => {
    await logout();
    onClose();
  };

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden
        className={`md:hidden fixed inset-0 z-40 bg-slate-900/40 transition-opacity ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />
      <aside className={`fixed md:relative left-0 top-0 md:top-auto md:left-auto z-50 md:z-auto w-[280px] md:w-[260px] h-screen shrink-0 flex flex-col border-r border-white/60 bg-white/95 md:bg-white/50 backdrop-blur-xl transform transition-transform duration-300 ease-out ${mobileOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        <div className="px-4 pt-5 pb-4 border-b border-slate-100/80">
          <BrandMark />
        </div>

        <div className="flex-1 overflow-y-auto thin-scroll py-3">
          <div className="px-2 mb-1">
            {NAV.top.filter((i) => allow(i.key)).map((it) => <NavItem key={it.key} item={it} onClose={onClose} />)}
          </div>

          {NAV.groups.map((g) => {
            const items = g.items.filter((i) => allow(i.key));
            if (items.length === 0) return null;
            return <Group key={g.label} label={g.label} items={items} onClose={onClose} />;
          })}

          {NAV.bottom.some((i) => allow(i.key)) && (
            <div className="mt-2 pt-2 border-t border-slate-100">
              <div className="px-3 pt-3 pb-1.5 text-[10px] tracking-[0.16em] font-semibold text-slate-400">
                SYSTEM
              </div>
              <div className="flex flex-col gap-0.5 px-2">
                {NAV.bottom.filter((i) => allow(i.key)).map((it) => <NavItem key={it.key} item={it} onClose={onClose} />)}
              </div>
            </div>
          )}
        </div>

        <div className="px-4 py-3 border-t border-slate-100/80">
          <div className="glass rounded-xl px-3 py-2.5 flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#29ABE2] to-[#0e7fb1] grid place-items-center text-white text-xs font-semibold">
              {user?.name?.charAt(0) || "U"}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-slate-800 truncate">{user?.name || "User"}</div>
              <div className="text-[11px] text-slate-500 truncate capitalize">{isDemo ? "Demo mode" : user?.role || "guest"}</div>
            </div>
            {isDemo ? (
              <NavLink
                to="/login"
                onClick={onClose}
                className="text-[11px] font-semibold text-[#0c6a99] hover:text-[#0e7fb1] px-2 py-1.5 rounded-lg hover:bg-white transition shrink-0"
              >
                Sign in
              </NavLink>
            ) : (
              <button
                onClick={handleLogout}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
                aria-label="Logout"
              >
                <LogOut className="h-4 w-4" strokeWidth={2} />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
