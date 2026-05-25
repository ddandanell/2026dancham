import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import {
  Check, ArrowRight, Building2, Briefcase, User, Crown,
  Globe, Calendar, FileText, MessageSquare, Zap, Star, ChevronRight,
} from 'lucide-react';

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScaleIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const plans = [
  {
    name: 'Individual',
    icon: User,
    price: '1,800,000',
    period: 'per year',
    description: 'For professionals and entrepreneurs',
    features: [
      'Invitations to all standard events',
      'Invitations to member-only special events',
    ],
    highlighted: false,
    accentClass: 'from-slate-blue/20 to-transparent',
  },
  {
    name: 'Corporate I',
    icon: Building2,
    price: '10,000,000',
    period: 'per year',
    description: 'For companies seeking visibility',
    features: [
      'All Individual benefits',
      'Logo featured on website',
      'One complimentary hosted networking event per year',
    ],
    highlighted: true,
    accentClass: 'from-warm-gold/20 to-transparent',
  },
  {
    name: 'Corporate II',
    icon: Briefcase,
    price: '29,000,000',
    period: 'per year',
    description: 'For groups with multiple companies',
    features: [
      'All Corporate I benefits',
      'Covers multiple companies within a group',
      'Distribute promotional materials at special events',
      'One section per bimonthly newsletter',
    ],
    highlighted: false,
    accentClass: 'from-slate-blue/20 to-transparent',
  },
  {
    name: 'Corporate III',
    icon: Crown,
    price: '59,000,000',
    period: 'per year',
    description: 'Premium tier for maximum exposure',
    features: [
      'All Corporate II benefits',
      'Prominent logo placement on website',
      'Complimentary booth space at special events',
    ],
    highlighted: false,
    accentClass: 'from-warm-gold/10 to-transparent',
  },
];

const benefits = [
  { icon: Globe, title: 'Global Network', desc: 'Access to 150+ members spanning industries and markets across Denmark and Indonesia.' },
  { icon: Calendar, title: 'Exclusive Events', desc: '40+ annual events including galas, trade forums, and curated workshops.' },
  { icon: FileText, title: 'Market Intelligence', desc: 'Quarterly insights on Danish–Indonesian trade trends and regulatory changes.' },
  { icon: MessageSquare, title: 'Advocacy', desc: 'Direct representation at government and regulatory bodies on your behalf.' },
  { icon: Zap, title: 'Business Matching', desc: 'Curated introductions to vetted potential partners and investors.' },
  { icon: Star, title: 'Recognition', desc: 'Featured in annual awards, publications, and member spotlights.' },
];

export default function Membership() {
  return (
    <>
      <SEO
        title="Membership"
        description="Join DanCham — Individual and Corporate membership plans starting from IDR 1,800,000/year. Connect with the Danish-Indonesian business community."
        keywords="DanCham membership, join DanCham, Danish business Indonesia membership, corporate membership Jakarta"
        canonical="/membership"
      />

      <div className="overflow-hidden">

        {/* ── HERO ── */}
        <section className="relative min-h-[90svh] flex items-end bg-danish-navy overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/membership-benefits.jpg')] bg-cover bg-center opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-danish-navy/60 via-danish-navy/50 to-danish-navy/95" />
          <div className="grain absolute inset-0 opacity-40 pointer-events-none" />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 pt-40">
            <FadeIn>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-px bg-warm-gold" />
                <span className="text-warm-gold text-xs font-semibold tracking-[0.25em] uppercase">Membership</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] max-w-4xl mb-8">
                Unlock Your<br />
                <span className="text-gradient-gold italic">Business Potential</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.16}>
              <p className="text-white/65 text-lg sm:text-xl max-w-xl leading-relaxed mb-10">
                Choose the membership tier that fits your goals — and gain access to exclusive events, curated introductions, and industry intelligence.
              </p>
            </FadeIn>

            <FadeIn delay={0.22}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/join"
                  className="btn-premium inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide"
                >
                  Apply for Membership
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white/80 text-sm font-semibold hover:bg-white/8 transition-all duration-300"
                >
                  View Plans
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Scroll cue */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent mx-auto" />
          </motion.div>
        </section>

        {/* ── STAT STRIP ── */}
        <section className="bg-warm-gold/10 border-y border-warm-gold/20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {[
                { value: '150+', label: 'Members' },
                { value: '40+', label: 'Annual Events' },
                { value: '30+', label: 'Years Active' },
                { value: '2', label: 'Countries Bridged' },
              ].map((s, i) => (
                <FadeIn key={s.label} delay={i * 0.06}>
                  <div>
                    <div className="text-2xl sm:text-3xl font-sora font-bold text-gradient-gold">{s.value}</div>
                    <div className="text-xs sm:text-sm text-danish-navy/60 font-medium mt-1">{s.label}</div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── BENEFITS ── */}
        <section className="bg-off-white py-24 lg:py-32 relative overflow-hidden">
          <div className="grain absolute inset-0 opacity-30 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

            <div className="mb-16 max-w-2xl">
              <FadeIn>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-px bg-warm-gold" />
                  <span className="text-warm-gold text-xs font-semibold tracking-[0.2em] uppercase">Why Join</span>
                </div>
                <h2 className="font-sora text-4xl sm:text-5xl font-bold text-danish-navy leading-tight">
                  Benefits of<br className="hidden sm:block" /> Membership
                </h2>
              </FadeIn>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {benefits.map((b, i) => (
                <FadeIn key={b.title} delay={i * 0.07}>
                  <div className="group bg-white rounded-2xl p-7 h-full card-lift border border-gray-100/80 hover:border-warm-gold/20 transition-colors duration-500">
                    <div className="w-12 h-12 rounded-xl bg-danish-navy/5 flex items-center justify-center mb-5 group-hover:bg-warm-gold/10 transition-colors duration-300">
                      <b.icon className="w-5 h-5 text-danish-navy group-hover:text-warm-gold transition-colors duration-300" />
                    </div>
                    <h3 className="font-sora text-base font-semibold text-danish-navy mb-2">{b.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRICING ── */}
        <section id="pricing" className="bg-danish-navy py-24 lg:py-36 relative overflow-hidden">
          <div className="grain absolute inset-0 opacity-25 pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-warm-gold/6 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

            <div className="text-center max-w-2xl mx-auto mb-16">
              <FadeIn>
                <div className="flex items-center justify-center gap-3 mb-5">
                  <div className="w-8 h-px bg-warm-gold/60" />
                  <span className="text-warm-gold text-xs font-semibold tracking-[0.2em] uppercase">Pricing</span>
                  <div className="w-8 h-px bg-warm-gold/60" />
                </div>
                <h2 className="font-sora text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
                  Membership Plans
                </h2>
                <p className="text-white/50 text-base">
                  Transparent pricing, no hidden fees. All invoiced and settled by bank transfer.
                </p>
              </FadeIn>
            </div>

            {/* Cards grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 items-start">
              {plans.map((plan, i) => (
                <ScaleIn key={plan.name} delay={i * 0.09} className="h-full">
                  {plan.highlighted ? (
                    /* ── Featured card ── */
                    <div className="relative rounded-3xl overflow-hidden h-full flex flex-col animate-pulse-glow bg-gradient-to-b from-warm-gold/15 to-danish-navy/40 glass-dark border border-warm-gold/30">
                      {/* Badge */}
                      <div className="relative overflow-hidden bg-warm-gold text-danish-navy text-[10px] font-bold text-center py-2.5 tracking-[0.2em] uppercase">
                        <span className="animate-shimmer relative z-10">Most Popular</span>
                      </div>

                      <div className="p-7 flex-grow">
                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                          <plan.icon className="w-5 h-5 text-warm-gold" />
                        </div>

                        <h3 className="font-sora text-xl font-bold text-white mb-1">{plan.name}</h3>
                        <p className="text-white/50 text-sm mb-7">{plan.description}</p>

                        <div className="mb-8">
                          <div className="text-xs font-semibold text-white/40 mb-1.5 uppercase tracking-widest">IDR</div>
                          <div className="text-gradient-gold font-sora text-3xl font-bold leading-none break-all">{plan.price}</div>
                          <div className="text-white/40 text-sm mt-1.5">/ {plan.period}</div>
                        </div>

                        <ul className="space-y-3">
                          {plan.features.map((f) => (
                            <li key={f} className="flex items-start gap-3">
                              <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-warm-gold/20 flex items-center justify-center">
                                <Check className="w-3 h-3 text-warm-gold" />
                              </span>
                              <span className="text-white/70 text-sm leading-snug">{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-7 pt-0">
                        <Link
                          to="/join"
                          className="btn-premium block w-full text-center py-3.5 rounded-xl text-sm font-semibold"
                        >
                          Get Started
                        </Link>
                      </div>
                    </div>
                  ) : (
                    /* ── Regular card ── */
                    <div className="relative rounded-3xl overflow-hidden h-full flex flex-col bg-white/5 border border-white/10 card-lift hover:border-white/20 transition-colors duration-500">
                      <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${plan.accentClass} pointer-events-none`} />

                      <div className="relative p-7 flex-grow">
                        <div className="w-12 h-12 rounded-xl bg-white/8 flex items-center justify-center mb-6">
                          <plan.icon className="w-5 h-5 text-white/70" />
                        </div>

                        <h3 className="font-sora text-xl font-bold text-white mb-1">{plan.name}</h3>
                        <p className="text-white/40 text-sm mb-7">{plan.description}</p>

                        <div className="mb-8">
                          <div className="text-xs font-semibold text-white/30 mb-1.5 uppercase tracking-widest">IDR</div>
                          <div className="font-sora text-3xl font-bold text-white leading-none break-all">{plan.price}</div>
                          <div className="text-white/30 text-sm mt-1.5">/ {plan.period}</div>
                        </div>

                        <ul className="space-y-3">
                          {plan.features.map((f) => (
                            <li key={f} className="flex items-start gap-3">
                              <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                                <Check className="w-3 h-3 text-white/60" />
                              </span>
                              <span className="text-white/55 text-sm leading-snug">{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="relative p-7 pt-0">
                        <Link
                          to="/join"
                          className="block w-full text-center py-3.5 rounded-xl border border-white/20 text-white/80 text-sm font-semibold hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                        >
                          Get Started
                        </Link>
                      </div>
                    </div>
                  )}
                </ScaleIn>
              ))}
            </div>

            <FadeIn delay={0.4}>
              <p className="text-center text-white/30 text-xs mt-12 tracking-wide">
                All prices in Indonesian Rupiah (IDR) · Payment by invoice and bank transfer
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="relative py-24 lg:py-32 overflow-hidden bg-off-white">
          <div className="grain absolute inset-0 opacity-20 pointer-events-none" />
          <div className="absolute inset-0 bg-[url('/images/hero-networking-event.webp')] bg-cover bg-center opacity-8" />
          <div className="absolute inset-0 bg-gradient-to-br from-danish-navy via-danish-navy/95 to-slate-blue/90" />

          <div className="relative max-w-3xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
            <FadeIn>
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-8 h-px bg-warm-gold/60" />
                <span className="text-warm-gold text-xs font-semibold tracking-[0.25em] uppercase">Questions?</span>
                <div className="w-8 h-px bg-warm-gold/60" />
              </div>
              <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
                Not sure which plan<br className="hidden sm:block" />
                <span className="text-gradient-gold italic"> is right for you?</span>
              </h2>
              <p className="text-white/55 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                Our team is happy to walk you through the options and help you find the best fit.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="btn-premium inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full font-semibold text-sm"
                >
                  Talk to Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/members"
                  className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full border border-white/20 text-white/75 text-sm font-semibold hover:bg-white/8 hover:border-white/30 transition-all duration-300"
                >
                  See Our Members
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

      </div>
    </>
  );
}
