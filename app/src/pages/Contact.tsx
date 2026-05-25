import { useState } from 'react';
import { motion } from 'framer-motion';
import SEO from '@/components/SEO';
import {
  Mail, Phone, MapPin, Send, CheckCircle,
  Linkedin, Facebook, Instagram, Twitter
} from 'lucide-react';

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-8 h-px bg-warm-gold" />
      <span className="text-warm-gold text-sm font-semibold tracking-[0.2em] uppercase">{text}</span>
    </div>
  );
}

export default function Contact() {
  const settings = { email: 'admin@dancham.id', phone: '', address: 'Alamanda Tower, Jakarta' };
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: settings.email, href: `mailto:${settings.email}` },
    ...(settings.phone ? [{ icon: Phone, label: 'Phone', value: settings.phone, href: `tel:${settings.phone}` }] : []),
    { icon: MapPin, label: 'Address', value: settings.address, href: '#' },
  ];

  return (
    <>
      <SEO
        title="Contact"
        description={`Contact DanCham — ${settings.address}. Email: ${settings.email}`}
        keywords="contact DanCham, DanCham office, Danish Chamber Jakarta, TB Simatupang"
        canonical="/contact"
      />
      <div className="overflow-hidden">
      {/* ===== HERO ===== */}
      <section className="relative min-h-[50vh] flex items-center bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/networking-cocktail-event.webp')] bg-cover bg-center opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/90 to-danish-navy/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
          <FadeIn>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-px bg-warm-gold" />
              <span className="text-warm-gold text-sm font-medium tracking-[0.2em] uppercase">Contact</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-bold text-white leading-tight max-w-4xl mb-6">
              Get in <span className="text-gradient-gold">Touch</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              Have a question or want to learn more about DanCham? We'd love to hear from you.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <FadeIn>
                <SectionLabel text="Contact Info" />
                <h2 className="text-3xl font-sora font-bold text-danish-navy mb-6">
                  Let's Start a Conversation
                </h2>
                <p className="text-gray-600 leading-relaxed mb-10">
                  Whether you're interested in membership, events, or just want to say hello, 
                  our team is here to help.
                </p>
              </FadeIn>

              <div className="space-y-6">
                {contactInfo.map((info, i) => (
                  <FadeIn key={info.label} delay={i * 0.1}>
                    <a
                      href={info.href}
                      className="group flex items-start gap-4 p-4 rounded-xl hover:bg-off-white transition-colors duration-300"
                    >
                      <div className="w-12 h-12 rounded-xl bg-danish-navy/5 flex items-center justify-center flex-shrink-0 group-hover:bg-warm-gold/10 transition-colors">
                        <info.icon className="w-5 h-5 text-danish-navy group-hover:text-warm-gold transition-colors" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-danish-navy mb-1">{info.label}</div>
                        <div className="text-sm text-gray-600 leading-relaxed">{info.value}</div>
                      </div>
                    </a>
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={0.4}>
                <div className="mt-10 pt-8 border-t border-gray-100">
                  <div className="text-sm font-semibold text-danish-navy mb-4">Follow Us</div>
                  <div className="flex gap-3">
                    {[Linkedin, Facebook, Instagram, Twitter].map((Icon, i) => (
                      <a
                        key={i}
                        href="#"
                        className="w-11 h-11 rounded-xl bg-danish-navy/5 flex items-center justify-center text-gray-600 hover:text-danish-navy hover:bg-danish-navy/10 transition-all duration-300"
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Contact Form */}
            <FadeIn className="lg:col-span-3" delay={0.2}>
              <div className="bg-off-white rounded-3xl p-8 lg:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-sora font-bold text-danish-navy mb-3">Message Sent!</h3>
                    <p className="text-gray-600">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-danish-navy mb-2">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all bg-white"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-danish-navy mb-2">Email *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all bg-white"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-danish-navy mb-2">Company</label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all bg-white"
                          placeholder="Your company name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-danish-navy mb-2">Subject *</label>
                        <select
                          required
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all bg-white"
                        >
                          <option value="">Select a topic</option>
                          <option value="membership">Membership Inquiry</option>
                          <option value="events">Event Questions</option>
                          <option value="partnership">Partnership</option>
                          <option value="media">Media & Press</option>
                          <option value="general">General Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-danish-navy mb-2">Message *</label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all resize-none bg-white"
                        placeholder="Tell us how we can help..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="group w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-danish-navy text-white font-semibold rounded-xl hover:bg-danish-navy/90 transition-all duration-300"
                    >
                      Send Message
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== MAP PLACEHOLDER ===== */}
      <section className="h-[400px] bg-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-danish-navy/30 mx-auto mb-3" />
            <p className="text-danish-navy font-semibold">Wisma 46, Jakarta</p>
            <p className="text-gray-600 text-sm">Jl. Jend. Sudirman Kav. 1, Jakarta 10220</p>
          </div>
        </div>
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(#0F1F3C 1px, transparent 1px), linear-gradient(90deg, #0F1F3C 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </section>
    </div>
    </>
  );
}
