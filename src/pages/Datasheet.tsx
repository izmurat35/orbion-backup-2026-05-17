import { useState } from "react";
import emailjs from "@emailjs/browser";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

const EMAILJS_PUBLIC_KEY   = import.meta.env.VITE_EMAILJS_PUBLIC_KEY   as string;
const EMAILJS_SERVICE_ID   = import.meta.env.VITE_EMAILJS_SERVICE_ID   as string;
const USER_TEMPLATE_ID     = import.meta.env.VITE_EMAILJS_USER_TEMPLATE_ID  as string;
const ADMIN_TEMPLATE_ID    = import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID as string;

const PDF_URL = `${window.location.origin}/SILENCIO_Radar_System.pdf`;

const COUNTRIES = [
  "Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia","Australia","Austria","Azerbaijan",
  "Bahrain","Bangladesh","Belarus","Belgium","Belize","Benin","Bolivia","Bosnia and Herzegovina","Botswana","Brazil",
  "Brunei","Bulgaria","Burkina Faso","Cambodia","Cameroon","Canada","Chile","China","Colombia","Congo",
  "Costa Rica","Croatia","Cuba","Cyprus","Czech Republic","Denmark","Dominican Republic","Ecuador","Egypt",
  "El Salvador","Estonia","Ethiopia","Finland","France","Georgia","Germany","Ghana","Greece","Guatemala",
  "Honduras","Hungary","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Jamaica","Japan",
  "Jordan","Kazakhstan","Kenya","Kuwait","Latvia","Lebanon","Libya","Lithuania","Luxembourg","Malaysia",
  "Malta","Mexico","Moldova","Morocco","Mozambique","Myanmar","Namibia","Nepal","Netherlands","New Zealand",
  "Nicaragua","Nigeria","North Korea","Norway","Oman","Pakistan","Panama","Paraguay","Peru","Philippines",
  "Poland","Portugal","Qatar","Romania","Russia","Rwanda","Saudi Arabia","Senegal","Serbia","Singapore",
  "Slovakia","Slovenia","Somalia","South Africa","South Korea","Spain","Sri Lanka","Sudan","Sweden",
  "Switzerland","Syria","Taiwan","Tanzania","Thailand","Tunisia","Turkey","Uganda","Ukraine",
  "United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Venezuela","Vietnam",
  "Yemen","Zambia","Zimbabwe",
];

const Datasheet = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    confirmEmail: "",
    telephone: "",
    country: "",
    mailingList: false,
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target;
    const value = target.type === "checkbox" ? (target as HTMLInputElement).checked : target.value;
    setForm({ ...form, [target.name]: value });
    setErrors({ ...errors, [target.name]: "" });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.firstName.trim()) newErrors.firstName = "Required";
    if (!form.lastName.trim()) newErrors.lastName = "Required";
    if (!form.company.trim()) newErrors.company = "Required";
    if (!form.email.trim()) newErrors.email = "Required";
    if (form.email !== form.confirmEmail) newErrors.confirmEmail = "Emails do not match";
    if (!form.country) newErrors.country = "Required";
    if (!form.consent) newErrors.consent = "You must agree to the privacy policy";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSending(true);
    setSendError("");

    const sharedParams = {
      first_name: form.firstName,
      last_name: form.lastName,
      company: form.company,
      from_email: form.email,
      telephone: form.telephone || "Not provided",
      country: form.country,
      mailing_list: form.mailingList ? "Yes" : "No",
      download_link: PDF_URL,
    };

    try {
      // Email to the requester — includes PDF download link
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        USER_TEMPLATE_ID,
        { ...sharedParams, to_email: form.email },
        EMAILJS_PUBLIC_KEY
      );

      // Notification to Orbion
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        ADMIN_TEMPLATE_ID,
        { ...sharedParams, to_email: "info@orbiontechnologies.com" },
        EMAILJS_PUBLIC_KEY
      );

      setSubmitted(true);
    } catch (err) {
      console.error("EmailJS error:", err);
      setSendError("Something went wrong. Please email us directly at info@orbiontechnologies.com.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>

        {/* Hero */}
        <section className="bg-echo-dark pt-32 pb-16 border-b border-echo-navy">
          <div className="echo-container max-w-4xl mx-auto">
            <h1 className="echo-heading-xl text-echo-white mb-6">
              Silencio<sup className="text-primary text-2xl">®</sup>
            </h1>
            <p className="text-base md:text-lg text-echo-white/70 leading-relaxed max-w-2xl mb-8">
              Silencio® is an ultralight, compact radar system specifically designed for air-to-air
              object detection and tracking. It comprises no moving parts, a fully electronic beam-steered
              antenna array, and is engineered to meet the low Size, Weight, and Power (SWaP) requirements
              of airborne UAV platforms and ground-based security installations.
            </p>
            <a
              href="#download-form"
              className="inline-block bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wider px-10 py-4 hover:bg-primary/90 active:scale-[0.98] transition-colors"
            >
              Download Datasheet
            </a>
          </div>
        </section>

        {/* Form */}
        <section id="download-form" className="bg-background py-20">
          <div className="echo-container max-w-2xl mx-auto">
            <p className="echo-section-label mb-4">REQUEST ACCESS</p>
            <h2 className="echo-heading-md text-foreground mb-3">Download the Silencio® Datasheet</h2>
            <p className="echo-body mb-10">
              Complete your details below and click the Download Datasheet button to receive
              the full technical specification document.
            </p>

            {submitted ? (
              <div className="py-16 text-center border border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="echo-heading-md text-foreground mb-2">Datasheet sent</h3>
                <p className="echo-body">The Silencio® datasheet has been sent to <strong>{form.email}</strong>. Please check your inbox.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>

                {/* Name row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      First Name <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text" name="firstName" value={form.firstName} onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="John"
                    />
                    {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Last Name <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text" name="lastName" value={form.lastName} onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="Smith"
                    />
                    {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Company <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text" name="company" value={form.company} onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your organisation"
                  />
                  {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Email <span className="text-primary">*</span>
                  </label>
                  <input
                    type="email" name="email" value={form.email} onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                    placeholder="john@yourcompany.com"
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                {/* Confirm Email */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Confirm Email <span className="text-primary">*</span>
                  </label>
                  <input
                    type="email" name="confirmEmail" value={form.confirmEmail} onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                    placeholder="Confirm your email"
                  />
                  {errors.confirmEmail && <p className="text-xs text-red-500 mt-1">{errors.confirmEmail}</p>}
                </div>

                {/* Telephone */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Telephone
                  </label>
                  <input
                    type="tel" name="telephone" value={form.telephone} onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                    placeholder="+31 40 000 0000"
                  />
                </div>

                {/* Country */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Country <span className="text-primary">*</span>
                  </label>
                  <select
                    name="country" value={form.country} onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select your country</option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  {errors.country && <p className="text-xs text-red-500 mt-1">{errors.country}</p>}
                </div>

                {/* Mailing list */}
                <div className="flex items-start gap-3 pt-2">
                  <input
                    type="checkbox" name="mailingList" id="mailingList"
                    checked={form.mailingList}
                    onChange={handleChange}
                    className="mt-0.5 w-4 h-4 accent-primary flex-shrink-0"
                  />
                  <label htmlFor="mailingList" className="text-sm text-muted-foreground leading-relaxed">
                    Tick here to join our mailing list and receive updates on Orbion Technologies products and news.
                  </label>
                </div>

                {/* Consent */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox" name="consent" id="consent"
                    checked={form.consent}
                    onChange={handleChange}
                    className="mt-0.5 w-4 h-4 accent-primary flex-shrink-0"
                  />
                  <label htmlFor="consent" className="text-sm text-muted-foreground leading-relaxed">
                    I agree to the processing of my personal data. <span className="text-primary">*</span>
                  </label>
                </div>
                {errors.consent && <p className="text-xs text-red-500 -mt-4">{errors.consent}</p>}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wider py-4 hover:bg-primary/90 active:scale-[0.98] transition-colors mt-4 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {sending ? "Sending…" : "Download Datasheet"}
                </button>

                {sendError && (
                  <p className="text-xs text-red-500 text-center">{sendError}</p>
                )}

                <p className="text-xs text-muted-foreground text-center">
                  Fields marked <span className="text-primary">*</span> are required.
                </p>
              </form>
            )}
          </div>
        </section>

        <FooterSection hideMadeInEurope hideCta />
      </main>
    </div>
  );
};

export default Datasheet;
