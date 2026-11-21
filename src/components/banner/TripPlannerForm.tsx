import { useMemo, useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HiArrowLeft, HiArrowRight, HiCheck, HiMinus, HiPlus } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineEnvelope, HiOutlinePhone } from "react-icons/hi2";

type ContactMethod = "phone" | "whatsapp" | "email";

const FLEXIBLE = "I'm flexible";
const NEXT_3_MONTHS = "Within the next 3 months";
const CUSTOM = "__custom__";

/** Next month through the same month next year (e.g. Nov 2026 → Dec 2026 … Nov 2027). */
const buildMonthOptions = (now = new Date()) =>
  Array.from({ length: 12 }, (_, i) =>
    new Date(now.getFullYear(), now.getMonth() + 1 + i, 1).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    }),
  );

const CONTACT_OPTIONS: {
  id: ContactMethod;
  label: string;
  icon: React.ReactNode;
  placeholder: string;
  type: string;
}[] = [
  { id: "phone", label: "Phone", icon: <HiOutlinePhone />, placeholder: "+255 700 000 000", type: "tel" },
  { id: "whatsapp", label: "WhatsApp", icon: <FaWhatsapp />, placeholder: "WhatsApp number", type: "tel" },
  { id: "email", label: "Email", icon: <HiOutlineEnvelope />, placeholder: "you@example.com", type: "email" },
];

const labelCls = "block text-[11px] font-semibold tracking-wider uppercase text-deep-charcoal mb-2";
const optionalCls = "normal-case tracking-normal font-normal text-muted-grey";
const inputCls =
  "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-deep-charcoal placeholder:text-muted-grey outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

const Stepper = ({
  value,
  min,
  max,
  onChange,
  label,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  label: string;
}) => (
  <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-2 py-1.5">
    <button
      type="button"
      aria-label={`Decrease ${label}`}
      disabled={value <= min}
      onClick={() => onChange(value - 1)}
      className="grid h-8 w-8 place-items-center rounded-md text-primary hover:bg-primary/10 disabled:text-gray-300 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed"
    >
      <HiMinus />
    </button>
    <span className="text-sm font-semibold text-deep-charcoal tabular-nums" aria-live="polite">
      {value}
    </span>
    <button
      type="button"
      aria-label={`Increase ${label}`}
      disabled={value >= max}
      onClick={() => onChange(value + 1)}
      className="grid h-8 w-8 place-items-center rounded-md text-primary hover:bg-primary/10 disabled:text-gray-300 cursor-pointer disabled:cursor-not-allowed"
    >
      <HiPlus />
    </button>
  </div>
);

const TripPlannerForm = () => {
  const months = useMemo(() => buildMonthOptions(), []);
  const todayISO = useMemo(() => new Date().toISOString().split("T")[0], []);
  const dateRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [when, setWhen] = useState("");
  const [customDate, setCustomDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [contactMethod, setContactMethod] = useState<ContactMethod>("email");
  const [contactValue, setContactValue] = useState("");
  const [notes, setNotes] = useState("");

  const contact = CONTACT_OPTIONS.find((c) => c.id === contactMethod)!;

  const whenLabel =
    when === CUSTOM
      ? customDate
        ? new Date(customDate + "T00:00").toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "Dates TBD"
      : when || "Dates TBD";

  const contactValid =
    contactMethod === "email"
      ? /^\S+@\S+\.\S+$/.test(contactValue.trim())
      : contactValue.replace(/\D/g, "").length >= 7;

  const handleWhenChange = (value: string) => {
    setWhen(value);
    if (value === CUSTOM) {
      // Open the native calendar right away where supported.
      requestAnimationFrame(() => {
        try {
          dateRef.current?.showPicker();
        } catch {
          dateRef.current?.focus();
        }
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    if (!contactValid) return;
    // TODO: wire up to the enquiry endpoint once available.
    console.info("Itinerary request", {
      when: when === CUSTOM ? customDate : when,
      adults,
      kids,
      contactMethod,
      contactValue,
      notes,
    });
    setStep(3);
  };

  const slide = {
    initial: { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -24 },
    transition: { duration: 0.25, ease: "easeOut" as const },
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
      className="w-full max-w-[440px] min-h-[500px] flex flex-col rounded-2xl border border-white/70 bg-white/95 backdrop-blur-sm p-6 sm:p-8 shadow-[0_20px_50px_-12px_rgba(89,50,10,0.25)] font-sans text-left"
    >
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-deep-charcoal">Plan Your Trip</h2>
        <p className="mt-1 text-sm text-gray-500">
          {step === 1 && "Get a custom itinerary in 24 hours"}
          {step === 2 && "Almost done. Where should we send it?"}
          {step === 3 && "We're on it!"}
        </p>
        {step !== 3 && (
          <div className="mt-4 flex justify-center gap-1.5" aria-label={`Step ${step} of 2`}>
            {[1, 2].map((s) => (
              <span
                key={s}
                className={`h-1 rounded-full transition-all duration-300 ${
                  s === step ? "w-8 bg-primary" : s < step ? "w-4 bg-primary/60" : "w-4 bg-gray-200"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait" initial={false}>
          {step === 1 && (
            <motion.div key="step1" {...slide} className="flex-1 flex flex-col gap-5">
              <div>
                <label htmlFor="trip-when" className={labelCls}>
                  When are you traveling? <span className={optionalCls}>(optional)</span>
                </label>
                <select
                  id="trip-when"
                  value={when}
                  onChange={(e) => handleWhenChange(e.target.value)}
                  className={`${inputCls} cursor-pointer ${when ? "" : "text-muted-grey"}`}
                >
                  <option value="">Select travel dates</option>
                  <optgroup label="Months">
                    {months.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Other">
                    <option value={FLEXIBLE}>{FLEXIBLE}</option>
                    <option value={NEXT_3_MONTHS}>{NEXT_3_MONTHS}</option>
                    <option value={CUSTOM}>Custom date…</option>
                  </optgroup>
                </select>
                {when === CUSTOM && (
                  <input
                    ref={dateRef}
                    type="date"
                    min={todayISO}
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    aria-label="Custom travel date"
                    className={`${inputCls} mt-2 cursor-pointer`}
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className={labelCls}>Adults</span>
                  <Stepper label="adults" value={adults} min={1} max={20} onChange={setAdults} />
                </div>
                <div>
                  <span className={labelCls}>
                    Kids 0–16 <span className={optionalCls}>(optional)</span>
                  </span>
                  <Stepper label="kids" value={kids} min={0} max={20} onChange={setKids} />
                </div>
              </div>

              <div className="mt-auto pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark transition-colors cursor-pointer"
                >
                  Continue <HiArrowRight />
                </button>
                <p className="mt-3 text-center text-xs text-muted-grey">
                  Free, no-obligation. Takes under a minute.
                </p>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" {...slide} className="flex-1 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3 rounded-lg bg-[#E5D3B3]/30 px-3.5 py-2.5 text-xs text-deep-charcoal">
                <span className="truncate">
                  {whenLabel} • {adults} adult{adults > 1 ? "s" : ""}
                  {kids > 0 && ` • ${kids} kid${kids > 1 ? "s" : ""}`}
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="shrink-0 text-primary font-medium hover:underline cursor-pointer"
                >
                  Edit
                </button>
              </div>

              <div>
                <span className={labelCls}>How can we contact you?</span>
                <div className="grid grid-cols-3 gap-2" role="radiogroup">
                  {CONTACT_OPTIONS.map((opt) => {
                    const active = opt.id === contactMethod;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setContactMethod(opt.id);
                          setContactValue("");
                        }}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-medium transition cursor-pointer ${
                          active
                            ? "border-primary bg-primary/10 text-primary-dark"
                            : "border-gray-200 text-gray-600 hover:border-primary/50"
                        }`}
                      >
                        {opt.icon}
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                <input
                  key={contactMethod}
                  type={contact.type}
                  required
                  autoFocus
                  value={contactValue}
                  onChange={(e) => setContactValue(e.target.value)}
                  placeholder={contact.placeholder}
                  aria-label={`Your ${contact.label}`}
                  className={`${inputCls} mt-2`}
                />
              </div>

              <div>
                <label htmlFor="trip-notes" className={labelCls}>
                  Anything else we should know? <span className={optionalCls}>(optional)</span>
                </label>
                <textarea
                  id="trip-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Honeymoon, must-see wildlife, Kilimanjaro climb, Zanzibar extension…"
                  className={`${inputCls} resize-none`}
                />
              </div>

              <div className="mt-auto">
                <button
                  type="submit"
                  disabled={!contactValid}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:bg-primary/40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Request my itinerary <HiArrowRight />
                </button>
                <div className="mt-3 flex items-center justify-between text-xs text-muted-grey">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1 hover:text-primary cursor-pointer"
                  >
                    <HiArrowLeft /> Back
                  </button>
                  <span>We reply within 24 hours.</span>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="done"
              {...slide}
              className="flex-1 flex flex-col items-center justify-center text-center gap-4"
            >
              <span className="grid h-14 w-14 place-items-center rounded-full bg-secondary/15 text-secondary text-2xl">
                <HiCheck />
              </span>
              <p className="text-sm text-gray-600 max-w-xs">
                Thank you! Our local experts will craft your itinerary and reach you via{" "}
                <strong className="text-deep-charcoal">{contact.label}</strong> within 24 hours.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.form>
  );
};

export default TripPlannerForm;
