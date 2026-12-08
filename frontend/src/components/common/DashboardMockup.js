import { motion } from "framer-motion";
import { Activity, Wrench, Sparkles, Gauge, AlertTriangle, CheckCircle2, TrendingUp, ShieldCheck } from "lucide-react";

const bars = [42, 58, 40, 66, 52, 74, 60, 82, 70, 88, 78, 92];

const SIDEBAR = [
  { label: "Dashboard", Icon: Activity },
  { label: "Work Orders", Icon: Wrench },
  { label: "Housekeeping", Icon: Sparkles },
  { label: "Utilities", Icon: Gauge },
  { label: "Compliance", Icon: ShieldCheck },
  { label: "Reports", Icon: TrendingUp },
];

const tickets = [
  { id: "WO-2481", title: "Chiller-2 abnormal sound", area: "Tower A · Roof", status: "In Progress", tone: "bg-blue-100 text-blue-700", icon: Wrench },
  { id: "HK-1173", title: "Lobby deep clean", area: "Block B · Ground", status: "Verified", tone: "bg-emerald-100 text-emerald-700", icon: Sparkles },
  { id: "WO-2482", title: "DG set monthly PM", area: "Utility Yard", status: "Scheduled", tone: "bg-amber-100 text-amber-700", icon: Gauge },
  { id: "CMP-091", title: "Fire safety doc expiring", area: "Compliance", status: "Action", tone: "bg-rose-100 text-rose-700", icon: AlertTriangle },
];

export default function DashboardMockup() {
  return (
    <div className="relative w-full" data-testid="hero-dashboard-mockup">
      <div className="rounded-2xl bg-white ring-1 ring-slate-200 shadow-[0_40px_90px_-30px_rgba(11,19,43,0.35)] overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 bg-slate-50/70">
          <span className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="ml-2 text-[11px] font-bold text-slate-500 tracking-wide">TF-HUB · Facility Command Centre</span>
          <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ticker-blink" /> LIVE
          </span>
        </div>

        <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[150px_1fr]">
          <div className="border-r border-slate-100 py-4 sm:px-3 flex sm:flex-col gap-2 items-center sm:items-stretch justify-center bg-slate-50/40">
            {SIDEBAR.map(({ label, Icon }, i) => (
              <div
                key={label}
                className={`flex items-center justify-center sm:justify-start gap-2 h-8 rounded-lg text-[10px] font-semibold ${
                  i === 0 ? "bg-brand-softblue text-brand-blue sm:px-2.5" : "text-slate-400"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{label}</span>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: "Open Tasks", val: "128", tint: "text-brand-blue" },
                { label: "Assets Active", val: "1,842", tint: "text-brand-emerald" },
                { label: "Compliance", val: "96.4%", tint: "text-brand-cyan" },
              ].map((k) => (
                <div key={k.label} className="rounded-xl border border-slate-100 bg-slate-50/60 p-3">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">{k.label}</p>
                  <p className={`mt-1 font-display font-extrabold text-lg sm:text-xl ${k.tint}`}>{k.val}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-slate-100 p-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Work Orders · This Week</p>
                <TrendingUp className="w-3.5 h-3.5 text-brand-emerald" />
              </div>
              <div className="mt-3 flex items-end gap-1.5 h-20">
                {bars.map((h, i) => (
                  <motion.span
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.8 + i * 0.06, duration: 0.6, ease: "easeOut" }}
                    className={`flex-1 rounded-t-md ${i === bars.length - 1 ? "bg-brand-gradient" : i % 3 === 0 ? "bg-blue-200" : "bg-emerald-200"}`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {tickets.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 + i * 0.15 }}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-100 px-2.5 py-2"
                >
                  <t.icon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-slate-700 truncate">{t.title}</p>
                    <p className="text-[9px] text-slate-400 truncate">{t.id} · {t.area}</p>
                  </div>
                  <span className={`ml-auto shrink-0 text-[9px] font-bold px-2 py-0.5 rounded-full ${t.tone}`}>{t.status}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        className="absolute -bottom-5 -left-4 sm:-left-8 rounded-xl bg-white ring-1 ring-slate-200 shadow-xl px-4 py-3 flex items-center gap-3"
        data-testid="hero-kpi-card"
      >
        <span className="grid place-items-center w-9 h-9 rounded-full bg-emerald-50">
          <CheckCircle2 className="w-4.5 h-4.5 text-brand-emerald w-5 h-5" />
        </span>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Closed Today</p>
          <p className="font-display font-extrabold text-slate-900 text-lg leading-tight">37 Tasks</p>
        </div>
      </motion.div>
    </div>
  );
}
