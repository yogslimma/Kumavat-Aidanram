import React, { useState } from "react";
import { motion } from "framer-motion";
import { createInquiry } from "@/lib/api";
import { toast } from "sonner";

const ease = [0.76, 0, 0.24, 1];

const projectTypes = [
  "Interior Design (Corporate)",
  "Interior Design (Residential)",
  "Painting Work",
  "Electrical Work",
  "Tiles & Flooring",
  "Civil Construction",
  "Turnkey Fit-out",
];

const budgets = [
  "Under ₹ 20 L",
  "₹ 20 L – 60 L",
  "₹ 60 L – 1.5 Cr",
  "₹ 1.5 Cr – 5 Cr",
  "₹ 5 Cr and above",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    project_type: "",
    budget: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Name, email and a message are required.");
      return;
    }
    setLoading(true);
    try {
      await createInquiry(form);
      setSent(true);
      toast.success("Enquiry received. We'll be in touch within 24 hours.");
      setForm({ name: "", email: "", phone: "", project_type: "", budget: "", message: "" });
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="bg-[#121212] text-[#f3f2ee] px-6 md:px-12 py-32 md:py-40 relative overflow-hidden"
    >
      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Left: Address & meta */}
        <div className="col-span-12 md:col-span-4 space-y-14">
          <div>
            <p className="font-mono-label text-white/50 mb-6">[ 09 / Contact ]</p>
            <h2 className="font-serif-display text-5xl md:text-6xl leading-[1] tracking-tighter">
              Start a{" "}
              <em className="italic text-[#b24c38]">project</em>.
              <br />
              Or a{" "}
              <em className="italic text-[#b24c38]">conversation</em>.
            </h2>
          </div>

          <div className="space-y-8">
            <div data-testid="office-mira-road">
              <p className="font-mono-label text-white/50 mb-2">Head Office · Mira Road</p>
              <p className="font-serif-display text-xl leading-snug">
                A-1/304, Ram Sagar CHS Ltd,
                <br />
                Mira Bhayandar Road, Ramdev Park,
                <br />
                Behind Shiv Garden, Mira Road East,
                <br />
                Thane — 401107, Maharashtra
              </p>
            </div>
            <div data-testid="office-ghatkopar">
              <p className="font-mono-label text-white/50 mb-2">Branch Office · Ghatkopar</p>
              <p className="font-serif-display text-xl leading-snug">
                Opposite Fire Station,
                <br />
                Near R-City Mall,
                <br />
                Ghatkopar West,
                <br />
                Mumbai — 400086, Maharashtra
              </p>
            </div>
            <div>
              <p className="font-mono-label text-white/50 mb-2">Reach</p>
              <a
                href="mailto:aidanramk@gmail.com"
                data-testid="contact-email-link"
                className="font-serif-display text-xl hover-underline"
              >
                aidanramk@gmail.com
              </a>
              <br />
              <a
                href="tel:+919870208351"
                data-testid="contact-phone-link"
                className="font-serif-display text-xl hover-underline"
              >
                +91 98702 08351
              </a>
              <br />
              <a
                href="https://wa.me/919870208351?text=Hi%20Kumavat%20Aidanram%20Interiors%2C%20I%27d%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-whatsapp-link"
                className="font-mono-label text-[#25D366] mt-3 inline-block hover-underline"
              >
                Chat on WhatsApp →
              </a>
            </div>
            <div>
              <p className="font-mono-label text-white/50 mb-2">Founder</p>
              <p className="font-serif-display text-xl">Aaidanram Kumawat</p>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="col-span-12 md:col-span-8 md:pl-12 space-y-8"
          data-testid="contact-form"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Field label="Your name" required>
              <input
                data-testid="contact-name"
                value={form.name}
                onChange={update("name")}
                placeholder="Rohan Mehta"
                className="input"
                type="text"
              />
            </Field>
            <Field label="Email" required>
              <input
                data-testid="contact-email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@company.com"
                className="input"
                type="email"
              />
            </Field>
            <Field label="Phone">
              <input
                data-testid="contact-phone"
                value={form.phone}
                onChange={update("phone")}
                placeholder="+91"
                className="input"
                type="tel"
              />
            </Field>
            <Field label="Project type">
              <select
                data-testid="contact-project-type"
                value={form.project_type}
                onChange={update("project_type")}
                className="input"
              >
                <option value="">Select</option>
                {projectTypes.map((p) => (
                  <option key={p} value={p} className="text-[#1a1a18]">
                    {p}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Estimated budget" className="md:col-span-2">
              <select
                data-testid="contact-budget"
                value={form.budget}
                onChange={update("budget")}
                className="input"
              >
                <option value="">Select</option>
                {budgets.map((b) => (
                  <option key={b} value={b} className="text-[#1a1a18]">
                    {b}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Tell us about your site" required className="md:col-span-2">
              <textarea
                data-testid="contact-message"
                value={form.message}
                onChange={update("message")}
                rows={4}
                placeholder="Land size, location, timeline, references…"
                className="input resize-none"
              />
            </Field>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-4 border-t border-white/10">
            <p className="text-white/50 text-sm max-w-md">
              We reply personally within 24 hours. No sales funnels, no
              auto-responders.
            </p>
            <button
              type="submit"
              disabled={loading || sent}
              data-testid="contact-submit-btn"
              className="group relative overflow-hidden border border-white/40 px-8 py-4 font-mono-label text-white hover:bg-[#f3f2ee] hover:text-[#121212] transition-colors disabled:opacity-50"
            >
              {loading ? "Sending…" : sent ? "Received ✓" : "Send Enquiry →"}
            </button>
          </div>
        </motion.form>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(243, 242, 238, 0.25);
          color: #f3f2ee;
          font-family: "Manrope", sans-serif;
          font-size: 15px;
          padding: 12px 0;
          outline: none;
          transition: border-color 0.3s ease;
        }
        .input:focus {
          border-color: #b24c38;
        }
        .input::placeholder {
          color: rgba(243, 242, 238, 0.35);
        }
        select.input option {
          background: #f3f2ee;
        }
      `}</style>
    </section>
  );
}

function Field({ label, children, required, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="font-mono-label text-white/50 block mb-2">
        {label} {required && <span className="text-[#b24c38]">*</span>}
      </span>
      {children}
    </label>
  );
}
