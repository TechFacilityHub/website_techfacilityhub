import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const INDUSTRY_OPTIONS = [
  "Hospital / Healthcare",
  "Hotel / Resort",
  "Corporate Office / IT Park",
  "Manufacturing / Industrial",
  "Educational Institution",
  "Shopping Mall / Retail",
  "Facility Management Company",
  "Other",
];

const EMPTY = { full_name: "", company_name: "", designation: "", email: "", mobile: "", industry: "", buildings: "", message: "" };

const inputCls =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-brand-cyan focus:ring-2 focus:ring-cyan-100 outline-none transition-all";

export default function DemoForm({ dark = false }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const er = {};
    if (!form.full_name.trim()) er.full_name = "Please enter your full name";
    if (!form.company_name.trim()) er.company_name = "Please enter your company name";
    if (!form.designation.trim()) er.designation = "Please enter your designation";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) er.email = "Enter a valid business email";
    if ((form.mobile.replace(/\D/g, "") || "").length < 10) er.mobile = "Enter a valid mobile number";
    if (!form.industry) er.industry = "Select your industry";
    if (!form.buildings.trim()) er.buildings = "Enter the number of buildings";
    return er;
  };

  const submit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;
    setSending(true);
    try {
      await axios.post(`${API}/demo-requests`, form);
      setDone(true);
      toast.success("Demo request received — our team will contact you shortly.");
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-3xl bg-white ring-1 ring-emerald-200 p-10 text-center" data-testid="demo-form-success">
        <span className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-emerald-50">
          <CheckCircle2 className="w-8 h-8 text-brand-emerald" />
        </span>
        <h3 className="mt-5 font-display font-extrabold text-2xl text-slate-900">Thank you, {form.full_name.split(" ")[0]}!</h3>
        <p className="mt-2 text-slate-600 max-w-md mx-auto">
          Your demo request for {form.company_name} has been received. The TF-HUB team will reach out to you shortly to schedule your free demo.
        </p>
      </div>
    );
  }

  const field = (name, placeholder, type = "text") => (
    <div>
      <input
        type={type}
        value={form[name]}
        onChange={set(name)}
        placeholder={placeholder}
        data-testid={`demo-input-${name.replace(/_/g, "-")}`}
        className={inputCls}
      />
      {errors[name] && <p className="mt-1 text-xs font-semibold text-rose-600" data-testid={`demo-error-${name.replace(/_/g, "-")}`}>{errors[name]}</p>}
    </div>
  );

  return (
    <Reveal>
      <form onSubmit={submit} noValidate className="rounded-3xl bg-white ring-1 ring-slate-200 shadow-[0_30px_70px_-30px_rgba(11,19,43,0.25)] p-6 sm:p-10" data-testid="demo-form">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {field("full_name", "Full Name *")}
          {field("company_name", "Company Name *")}
          {field("designation", "Designation *")}
          {field("email", "Business Email *", "email")}
          {field("mobile", "Mobile Number *", "tel")}
          <div>
            <select
              value={form.industry}
              onChange={set("industry")}
              data-testid="demo-input-industry"
              className={`${inputCls} ${form.industry ? "" : "text-slate-400"}`}
            >
              <option value="">Industry *</option>
              {INDUSTRY_OPTIONS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
            {errors.industry && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.industry}</p>}
          </div>
          <div className="sm:col-span-2">
            <input
              type="text"
              value={form.buildings}
              onChange={set("buildings")}
              placeholder="Number of Buildings / Sites *"
              data-testid="demo-input-buildings"
              className={inputCls}
            />
            {errors.buildings && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.buildings}</p>}
          </div>
          <div className="sm:col-span-2">
            <textarea
              value={form.message}
              onChange={set("message")}
              placeholder="Message (optional) — tell us about your facility operations"
              rows={4}
              data-testid="demo-input-message"
              className={`${inputCls} resize-none`}
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={sending}
          data-testid="demo-form-submit"
          className="group mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-brand-gradient px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/25 hover:shadow-emerald-500/30 hover:scale-[1.02] transition-all disabled:opacity-60"
        >
          {sending ? "Sending…" : "Request Free Demo"}
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        <p className="mt-4 text-xs text-slate-400">Your details are kept confidential and used only to schedule your demo.</p>
      </form>
    </Reveal>
  );
}
