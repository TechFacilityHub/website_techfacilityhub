export default function Logo({ dark = false, size = "h-10" }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={`${size} w-auto rounded-lg overflow-hidden bg-white ring-1 ${dark ? "ring-white/15" : "ring-slate-200"}`}>
        <img
          src="https://customer-assets-m6fa6gv7.emergentagent.net/job_33ba50c1-b04c-48e6-9771-4b8198a88421/artifacts/85a032e4a85fe518_logo%20%283%29_page-0001.jpg%20%281%29.jpeg"
          alt="TF-HUB logo"
          className="h-full w-full object-cover"
        />
      </span>
      <span className="leading-none">
        <span className={`block font-display font-extrabold tracking-tight text-lg ${dark ? "text-white" : "text-slate-900"}`}>
          TF-HUB
        </span>
        <span className={`block text-[10px] font-semibold tracking-[0.14em] uppercase ${dark ? "text-slate-400" : "text-slate-500"}`}>
          Techfacility Hub
        </span>
      </span>
    </span>
  );
}
