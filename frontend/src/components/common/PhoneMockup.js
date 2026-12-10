import { motion } from "framer-motion";

// TF-HUB is a single app. Technicians, housekeeping, laundry and security all
// sign in to the same app and see the work assigned to their role — so there is
// one real screen here, not a mock-up per team.
const APP_SHOT = {
  src: "/app-home.jpg",
  alt: "TF-HUB mobile app home screen showing pending, in-progress, overdue and urgent counts, quick actions for scanning assets, reporting issues, checklists and meters, and the bottom navigation.",
};

export default function PhoneMockup({ className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`relative w-[240px] sm:w-[270px] shrink-0 ${className}`}
      data-testid="phone-mockup"
    >
      <div className="rounded-[2.4rem] bg-slate-900 p-2.5 shadow-[0_40px_80px_-24px_rgba(11,19,43,0.5)] ring-1 ring-slate-700">
        <div className="relative rounded-[2rem] bg-white overflow-hidden">
          {/* Notch */}
          <span className="absolute top-2 left-1/2 -translate-x-1/2 z-10 w-20 h-5 bg-slate-900 rounded-full" />
          <img
            src={APP_SHOT.src}
            alt={APP_SHOT.alt}
            width="776"
            height="1600"
            loading="lazy"
            decoding="async"
            className="block w-full h-auto"
          />
        </div>
      </div>
    </motion.div>
  );
}
