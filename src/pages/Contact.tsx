import { useState } from "react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

const Contact = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    useCase: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contact from ${form.firstName} ${form.lastName} — ${form.company}`);
    const body = encodeURIComponent(
      `Name: ${form.firstName} ${form.lastName}\nCompany: ${form.company}\nEmail: ${form.email}\nUse Case: ${form.useCase}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:info@orbiontechnologies.com,murat.iz@orbiontechnologies.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>

        {/* Hero */}
        <section className="bg-echo-dark pt-32 pb-16 border-b border-echo-navy">
          <div className="echo-container max-w-4xl mx-auto">
            <p className="echo-section-label text-primary mb-4">GET IN TOUCH</p>
            <h1 className="echo-heading-xl text-echo-white mb-6">Contact Us</h1>
            <p className="text-base md:text-lg text-echo-white/70 leading-relaxed max-w-2xl">
              Tell us about your application, platform, and integration requirements.
              Our engineering team will respond within one business day.
            </p>
          </div>
        </section>

        {/* Main content */}
        <section className="bg-background py-16">
          <div className="echo-container">
            <div className="grid lg:grid-cols-2 gap-16 items-start">

              {/* Left — contact info */}
              <div>
                {/* Office */}
                <div className="mb-12">
                  <p className="echo-section-label mb-4">OFFICE</p>
                  <h2 className="echo-heading-md text-foreground mb-4">Eindhoven, Netherlands</h2>
                  <address className="not-italic echo-body leading-8">
                    De Zaale 11<br />
                    5612 AJ Eindhoven<br />
                    The Netherlands
                  </address>
                </div>

                {/* Email */}
                <div className="mb-12">
                  <p className="echo-section-label mb-4">EMAIL</p>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">General enquiries</p>
                      <a
                        href="mailto:info@orbiontechnologies.com"
                        className="text-primary font-medium hover:underline transition-colors"
                      >
                        info@orbiontechnologies.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* We'll answer section */}
                <div className="border-t border-border pt-10">
                  <h3 className="echo-heading-md text-foreground mb-3">We'll answer your questions</h3>
                  <p className="echo-body mb-6">
                    Whether you're evaluating Silencio for airborne DAA, counter-UAS at a critical site,
                    or autonomous ground operations, we are happy to walk you through the specs,
                    integration options, and test data.
                  </p>
                  <a
                    href="https://www.linkedin.com/company/108963530/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    Follow us on LinkedIn
                  </a>
                </div>
              </div>

              {/* Right — contact form */}
              <div className="bg-card border border-border p-8 md:p-10">
                <h2 className="echo-heading-md text-foreground mb-2">Need help?</h2>
                <p className="echo-body mb-8">
                  We'll answer your questions.
                </p>

                {submitted ? (
                  <div className="py-12 text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="echo-heading-md text-foreground mb-2">Message sent</h3>
                    <p className="echo-body">We'll get back to you within one business day.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                          First Name <span className="text-primary">*</span>
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          required
                          value={form.firstName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                          Last Name <span className="text-primary">*</span>
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          required
                          value={form.lastName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                          placeholder="Smith"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Company / Organisation <span className="text-primary">*</span>
                      </label>
                      <input
                        type="text"
                        name="company"
                        required
                        value={form.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                        placeholder="Your organisation"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Work Email <span className="text-primary">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                        placeholder="john@yourcompany.com"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Use Case
                      </label>
                      <select
                        name="useCase"
                        value={form.useCase}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                      >
                        <option value="">Select a use case</option>
                        <option value="Airport / Airspace Security">Airport / Airspace Security</option>
                        <option value="Port / Maritime Security">Port / Maritime Security</option>
                        <option value="Energy / Critical Infrastructure">Energy / Critical Infrastructure</option>
                        <option value="UAV Detect-and-Avoid (DAA)">UAV Detect-and-Avoid (DAA)</option>
                        <option value="Defence / Military">Defence / Military</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                        placeholder="Describe your platform, operating environment, and integration requirements…"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wider py-4 hover:bg-primary/90 active:scale-[0.98] transition-colors"
                    >
                      Send Message
                    </button>

                  </form>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* Map placeholder */}
        <section className="bg-echo-light py-0">
          <div className="w-full h-64 md:h-80">
            <iframe
              title="Orbion Technologies office location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2486.9!2d5.4853!3d51.4478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c6d91c2b0b0001%3A0x0!2sDe+Zaale+11%2C+5612+AJ+Eindhoven!5e0!3m2!1sen!2snl!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(0.3) contrast(1.05)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <FooterSection hideMadeInEurope hideCta />
      </main>
    </div>
  );
};

export default Contact;
