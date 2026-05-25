import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '@/components/SEO';
import { ArrowRight, CheckCircle, User, Building2, Crown } from 'lucide-react';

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

const steps = [
  { number: '01', title: 'Choose Your Plan', desc: 'Select the membership tier that fits your needs' },
  { number: '02', title: 'Fill Application', desc: 'Complete the application form with your details' },
  { number: '03', title: 'Review Process', desc: 'Our team reviews your application within 3 business days' },
  { number: '04', title: 'Welcome Aboard', desc: 'Receive your member credentials and start connecting' },
];

export default function Join() {
  const [_step, _setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    plan: 'corporate',
    name: '',
    email: '',
    company: '',
    position: '',
    phone: '',
    industry: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Join DanCham"
        description="Join DanCham today — become part of the Danish-Indonesian business community. Individual and corporate membership plans available."
        keywords="join DanCham, DanCham membership application, Danish business network, become a member"
        canonical="/join"
      />
      <div className="overflow-hidden">
      {/* ===== HERO ===== */}
      <section className="relative min-h-[50vh] flex items-center bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-networking-event.webp')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/90 to-danish-navy/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
          <FadeIn>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-px bg-warm-gold" />
              <span className="text-warm-gold text-sm font-medium tracking-[0.2em] uppercase">Join</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-bold text-white leading-tight max-w-4xl mb-6">
              Become a <span className="text-gradient-gold">Member</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              Join a thriving community of Danish and Indonesian business leaders.
            </p>
          </FadeIn>
        </div>
      </section>

      {submitted ? (
        <section className="bg-white py-32">
          <div className="max-w-xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-3xl font-sora font-bold text-danish-navy mb-4">Application Received!</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Thank you for your interest in joining DanCham. Our team will review your application and get back to you within 3 business days.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-danish-navy text-white font-semibold rounded-full hover:bg-danish-navy/90 transition-colors"
                >
                  Back to Home
                </Link>
                <Link
                  to="/events"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-gray-200 text-danish-navy font-semibold rounded-full hover:bg-off-white transition-colors"
                >
                  Browse Events
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      ) : (
        <>
          {/* ===== HOW IT WORKS ===== */}
          <section className="bg-white py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <FadeIn>
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <div className="w-8 h-px bg-warm-gold" />
                    <span className="text-warm-gold text-sm font-semibold tracking-[0.2em] uppercase">Process</span>
                    <div className="w-8 h-px bg-warm-gold" />
                  </div>
                  <h2 className="text-4xl lg:text-5xl font-sora font-bold text-danish-navy leading-tight">
                    How It Works
                  </h2>
                </FadeIn>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((s, i) => (
                  <FadeIn key={s.number} delay={i * 0.1}>
                    <div className="text-center group">
                      <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-off-white mb-6 group-hover:bg-danish-navy transition-colors duration-500">
                        <span className="text-2xl font-sora font-bold text-warm-gold">{s.number}</span>
                        {i < steps.length - 1 && (
                          <div className="hidden lg:block absolute -right-10 top-1/2 w-8 h-px bg-gray-200" />
                        )}
                      </div>
                      <h3 className="text-lg font-sora font-semibold text-danish-navy mb-2">{s.title}</h3>
                      <p className="text-gray-600 text-sm">{s.desc}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </section>

          {/* ===== APPLICATION FORM ===== */}
          <section className="bg-off-white py-24 lg:py-32">
            <div className="max-w-3xl mx-auto px-6 lg:px-8">
              <FadeIn>
                <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-8 h-px bg-warm-gold" />
                    <span className="text-warm-gold text-sm font-semibold tracking-[0.2em] uppercase">Application</span>
                  </div>
                  <h2 className="text-3xl font-sora font-bold text-danish-navy mb-8">
                    Membership Application
                  </h2>

                  {/* Plan Selection */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-danish-navy mb-3">Select Plan *</label>
                    <div className="grid sm:grid-cols-3 gap-4">
                      {[
                        { id: 'individual', icon: User, name: 'Individual', price: 'IDR 2.5M/yr' },
                        { id: 'corporate', icon: Building2, name: 'Corporate', price: 'IDR 8.5M/yr' },
                        { id: 'patron', icon: Crown, name: 'Patron', price: 'IDR 25M/yr' },
                      ].map((plan) => (
                        <button
                          key={plan.id}
                          onClick={() => setFormData({ ...formData, plan: plan.id })}
                          className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                            formData.plan === plan.id
                              ? 'border-warm-gold bg-warm-gold/5'
                              : 'border-gray-100 hover:border-gray-200'
                          }`}
                        >
                          <plan.icon className={`w-5 h-5 mb-2 ${formData.plan === plan.id ? 'text-warm-gold' : 'text-gray-400'}`} />
                          <div className="font-semibold text-sm text-danish-navy">{plan.name}</div>
                          <div className="text-xs text-gray-600">{plan.price}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-danish-navy mb-2">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all bg-off-white"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-danish-navy mb-2">Email *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all bg-off-white"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-danish-navy mb-2">Company *</label>
                        <input
                          type="text"
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all bg-off-white"
                          placeholder="Company name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-danish-navy mb-2">Position</label>
                        <input
                          type="text"
                          value={formData.position}
                          onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all bg-off-white"
                          placeholder="Your job title"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-danish-navy mb-2">Phone</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all bg-off-white"
                          placeholder="+62..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-danish-navy mb-2">Industry</label>
                        <select
                          value={formData.industry}
                          onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all bg-off-white"
                        >
                          <option value="">Select industry</option>
                          <option value="Technology">Technology</option>
                          <option value="Maritime">Maritime</option>
                          <option value="Energy">Energy</option>
                          <option value="Food & Beverage">Food & Beverage</option>
                          <option value="Design">Design</option>
                          <option value="Finance">Finance</option>
                          <option value="Manufacturing">Manufacturing</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-danish-navy mb-2">Why do you want to join?</label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all resize-none bg-off-white"
                        placeholder="Tell us about your business and why you'd like to join DanCham..."
                      />
                    </div>

                    <div className="flex items-start gap-3 pt-2">
                      <input
                        type="checkbox"
                        required
                        id="terms"
                        className="mt-1 w-4 h-4 rounded border-gray-300 text-warm-gold focus:ring-warm-gold"
                      />
                      <label htmlFor="terms" className="text-sm text-gray-600">
                        I agree to the <Link to="#" className="text-warm-gold hover:underline">Terms of Service</Link> and <Link to="#" className="text-warm-gold hover:underline">Privacy Policy</Link>.
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="group w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-danish-navy text-white font-semibold rounded-xl hover:bg-danish-navy/90 transition-all duration-300"
                    >
                      Submit Application
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                </div>
              </FadeIn>
            </div>
          </section>
        </>
      )}
    </div>
    </>
  );
}
