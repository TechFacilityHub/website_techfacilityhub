import { QrCode, Bell, CheckCircle2, Camera, ClipboardList, User, Wrench, Shirt, Truck } from "lucide-react";
import { motion } from "framer-motion";

// One app, one set of screens — what a staff member sees is driven by their role.
const SCREENS = {
  technician: {
    header: "Maintenance · My Work",
    rows: [
      { icon: Wrench, title: "WO-2481 · Chiller-2 check", tag: "In Progress", tone: "bg-blue-100 text-blue-700" },
      { icon: QrCode, title: "Scan asset QR", tag: "Action", tone: "bg-cyan-100 text-cyan-700" },
      { icon: ClipboardList, title: "PM Round · Tower A", tag: "4 tasks", tone: "bg-amber-100 text-amber-700" },
      { icon: CheckCircle2, title: "WO-2472 · Pump repair", tag: "Done", tone: "bg-emerald-100 text-emerald-700" },
    ],
    footer: Camera,
  },
  housekeeping: {
    header: "Housekeeping · Shift A",
    rows: [
      { icon: ClipboardList, title: "Lobby · Daily clean", tag: "Pending", tone: "bg-amber-100 text-amber-700" },
      { icon: Camera, title: "Upload photo proof", tag: "Step 2", tone: "bg-blue-100 text-blue-700" },
      { icon: CheckCircle2, title: "Corridor F · Done", tag: "Verified", tone: "bg-emerald-100 text-emerald-700" },
      { icon: Bell, title: "Restroom deep clean", tag: "New task", tone: "bg-cyan-100 text-cyan-700" },
    ],
    footer: ClipboardList,
  },
  laundry: {
    header: "Laundry · Linen Desk",
    rows: [
      { icon: Shirt, title: "Block B · 40 bed sheets", tag: "Requested", tone: "bg-amber-100 text-amber-700" },
      { icon: Truck, title: "Soiled pickup · Ward 3", tag: "Collected", tone: "bg-blue-100 text-blue-700" },
      { icon: CheckCircle2, title: "Fresh linen delivered", tag: "Done", tone: "bg-emerald-100 text-emerald-700" },
      { icon: ClipboardList, title: "Evening stock count", tag: "2 left", tone: "bg-cyan-100 text-cyan-700" },
    ],
    footer: Shirt,
  },
  security: {
    header: "Security · Gate 2",
    rows: [
      { icon: Bell, title: "Incident logged · 14:32", tag: "Review", tone: "bg-rose-100 text-rose-700" },
      { icon: ClipboardList, title: "Shift handover", tag: "18:00", tone: "bg-blue-100 text-blue-700" },
      { icon: CheckCircle2, title: "Gate pass #448", tag: "Cleared", tone: "bg-emerald-100 text-emerald-700" },
      { icon: User, title: "Visitor · Block C", tag: "Escorted", tone: "bg-cyan-100 text-cyan-700" },
    ],
    footer: Bell,
  },
};

export default function PhoneMockup({
  screen = "technician",
  className = "",
  delay = 0,
  width = "w-[240px] sm:w-[260px]",
}) {
  const s = SCREENS[screen] || SCREENS.technician;
  const FooterIcon = s.footer;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${width} shrink-0 ${className}`}
      data-testid={`phone-mockup-${screen}`}
    >
      <div className="rounded-[2.4rem] bg-slate-900 p-2.5 shadow-[0_40px_80px_-24px_rgba(11,19,43,0.5)] ring-1 ring-slate-700">
        <div className="rounded-[2rem] bg-white overflow-hidden">
          <div className="relative px-5 pt-4 pb-3 bg-brand-gradient">
            <div className="mx-auto w-20 h-5 bg-slate-900 rounded-full mb-3" />
            <p className="text-white text-xs font-bold">{s.header}</p>
            <div className="mt-2 flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5">
              <Bell className="w-3 h-3 text-white" />
              <span className="text-[9px] font-semibold text-white/90">Push notification · New assignment</span>
            </div>
          </div>
          <div className="p-3 space-y-2">
            {s.rows.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: delay + 0.25 + i * 0.12 }}
                className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50/60 px-2.5 py-2.5"
              >
                <span className="grid place-items-center w-7 h-7 rounded-lg bg-white ring-1 ring-slate-200 shrink-0">
                  <r.icon className="w-3.5 h-3.5 text-brand-blue" />
                </span>
                <p className="text-[10px] font-bold text-slate-700 leading-tight min-w-0 truncate">{r.title}</p>
                <span className={`ml-auto text-[8px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${r.tone}`}>{r.tag}</span>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-around items-center px-4 py-2.5 border-t border-slate-100">
            <FooterIcon className="w-4 h-4 text-brand-blue" />
            <ClipboardList className="w-4 h-4 text-slate-300" />
            <User className="w-4 h-4 text-slate-300" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
