"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Linkedin, Github, Send, CheckCircle, AlertCircle, MapPin, Phone } from "lucide-react";
import { sanitizeInput, validateEmail, validateName, validateMessage } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!validateName(form.name)) newErrors.name = "Please enter a valid name (2–100 characters, letters only).";
    if (!validateEmail(form.email)) newErrors.email = "Please enter a valid email address.";
    if (!validateMessage(form.message)) newErrors.message = "Message must be between 10 and 2000 characters.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");

    const sanitized = {
      name: sanitizeInput(form.name),
      email: sanitizeInput(form.email),
      subject: sanitizeInput(form.subject),
      message: sanitizeInput(form.message),
    };

    // Mailto fallback (replace with your API endpoint for production)
    const mailtoLink = `mailto:adityayadav23.official@gmail.com?subject=${encodeURIComponent(sanitized.subject || "Portfolio Inquiry from " + sanitized.name)}&body=${encodeURIComponent(`Name: ${sanitized.name}\nEmail: ${sanitized.email}\n\n${sanitized.message}`)}`;

    try {
      window.open(mailtoLink, "_blank");
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputClass = (field?: string) =>
    `w-full bg-surface-3 border ${field ? "border-red-500/50" : "border-border"} text-text-primary text-sm rounded-lg px-4 py-3 placeholder:text-text-tertiary focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-200`;

  return (
    <section id="contact" ref={ref} className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-accent text-xs tracking-widest">CONTACT</span>
          <span className="flex-1 h-px bg-border max-w-16" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-3xl lg:text-4xl text-text-primary leading-tight mb-4"
            >
              Let&apos;s talk{" "}
              <span className="text-gradient">data.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-text-secondary leading-relaxed mb-10"
            >
              Open to Data Analyst and BI Developer roles at organizations where analytical rigor drives real decisions. If you&apos;re looking for someone who combines technical depth with strong communication, let&apos;s connect.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4"
            >
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "adityayadav23.official@gmail.com",
                  href: "mailto:adityayadav23.official@gmail.com",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+91 9920262730",
                  href: "tel:+919920262730",
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  value: "linkedin.com/in/aditya-yadav2003",
                  href: "https://linkedin.com/in/aditya-yadav2003",
                },
                {
                  icon: Github,
                  label: "GitHub",
                  value: "github.com/AdityaYadav23",
                  href: "https://github.com/AdityaYadav23",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Thane, Maharashtra (Open to Relocation)",
                  href: null,
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-text-tertiary text-xs mb-0.5">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-text-secondary text-sm hover:text-text-primary transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-text-secondary text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-surface-2 border border-border rounded-2xl p-6 lg:p-8"
          >
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-8">
                <div className="w-14 h-14 rounded-full bg-success/10 border border-success/20 flex items-center justify-center mb-4">
                  <CheckCircle size={24} className="text-success" />
                </div>
                <h3 className="font-display font-semibold text-text-primary text-lg mb-2">Message sent!</h3>
                <p className="text-text-secondary text-sm mb-6">Your email client should have opened. Thanks for reaching out.</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-accent text-sm hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="font-display font-semibold text-text-primary mb-6">Send a Message</h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-text-tertiary text-xs mb-1.5">Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      maxLength={100}
                      className={inputClass(errors.name)}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-text-tertiary text-xs mb-1.5">Email *</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      maxLength={254}
                      className={inputClass(errors.email)}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-text-tertiary text-xs mb-1.5">Subject</label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="e.g. Data Analyst Opportunity"
                    maxLength={200}
                    className={inputClass()}
                  />
                </div>

                <div>
                  <label className="block text-text-tertiary text-xs mb-1.5">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, project, or how you'd like to collaborate..."
                    rows={5}
                    maxLength={2000}
                    className={inputClass(errors.message) + " resize-none"}
                  />
                  <div className="flex items-start justify-between mt-1">
                    {errors.message ? (
                      <p className="text-red-400 text-xs">{errors.message}</p>
                    ) : (
                      <span />
                    )}
                    <p className="text-text-tertiary text-xs">{form.message.length}/2000</p>
                  </div>
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                    <AlertCircle size={14} className="text-red-400" />
                    <p className="text-red-400 text-xs">Something went wrong. Please try emailing directly.</p>
                  </div>
                )}

                <button
                  onClick={handleSubmit}
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-accent text-white font-semibold text-sm rounded-lg hover:bg-accent-dim transition-colors shadow-accent disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                >
                  {status === "loading" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-text-tertiary text-xs text-center">
                  Your information is never shared with third parties.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
