import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FileText, Scale, TrendingUp, Users, ChevronRight } from 'lucide-react';
import SEO from '@/components/SEO';

function SectionReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const policies = [
  { title: 'Omnibus Law on Job Creation', status: 'Active', date: '2026', desc: 'Monitoring the implementation of Indonesia\'s landmark labor reform and its impact on foreign investors.' },
  { title: 'Renewable Energy Incentives', status: 'Advocating', date: '2026', desc: 'Pushing for extended tax holidays and import duty exemptions for green energy investments.' },
  { title: 'Digital Economy Framework', status: 'Active', date: '2025', desc: 'Contributing to the development of data localization and digital trade regulations.' },
  { title: 'Maritime Safety Standards', status: 'Monitoring', date: '2025', desc: 'Working with Indonesian authorities on adopting international maritime safety protocols.' },
];

const letters = [
  { title: 'Letter to Minister of Investment on Tax Incentives', date: 'May 2026', recipients: 'Ministry of Investment/BKPM' },
  { title: 'Submission on Renewable Energy Roadmap 2026-2030', date: 'April 2026', recipients: 'Ministry of Energy' },
  { title: 'Feedback on Digital Economy Regulatory Framework', date: 'March 2026', recipients: 'Ministry of Communication' },
  { title: 'Joint Letter with EuroCham on Trade Barriers', date: 'February 2026', recipients: 'Ministry of Trade' },
];

export default function Advocacy() {
  return (
    <>
      <SEO
        title="Advocacy"
        description="DanCham advocacy — we represent Danish business interests in Indonesia through policy engagement, government dialogue, and industry collaboration."
        keywords="DanCham advocacy, Danish business policy Indonesia, trade policy, investment Indonesia"
        canonical="/advocacy"
      />
      <div className="overflow-hidden">
      <section className="relative py-32 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-warm-gold rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-danish-red rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionReveal>
            <div className="text-center max-w-4xl mx-auto">
              <span className="text-warm-gold font-semibold text-sm uppercase tracking-widest mb-4 block">Advocacy</span>
              <h1 className="text-5xl md:text-7xl font-bold text-white font-playfair mb-6 leading-tight">
                Shaping <span className="text-gradient-gold">Policy</span>
              </h1>
              <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
                DanCham represents member interests at the highest levels of government, advocating for better business conditions.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-danish-red font-semibold text-sm uppercase tracking-widest mb-2 block">Impact</span>
              <h2 className="text-4xl md:text-5xl font-bold text-danish-navy font-playfair">Our Advocacy Work</h2>
            </div>
          </SectionReveal>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Scale, value: '48', label: 'Policy Submissions' },
              { icon: Users, value: '120+', label: 'Companies Represented' },
              { icon: TrendingUp, value: '$2.4B', label: 'Trade Impact' },
            ].map((stat, i) => (
              <SectionReveal key={stat.label} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-8 shadow-card text-center">
                  <div className="w-14 h-14 rounded-xl bg-danish-navy/5 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-7 h-7 text-danish-navy" />
                  </div>
                  <div className="text-4xl font-bold text-danish-navy font-sora mb-2">{stat.value}</div>
                  <div className="text-slate-blue">{stat.label}</div>
                </div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal>
            <h3 className="text-2xl font-bold text-danish-navy mb-6">Active Policy Areas</h3>
          </SectionReveal>
          <div className="space-y-4 mb-16">
            {policies.map((policy, i) => (
              <SectionReveal key={policy.title} delay={i * 0.1}>
                <div className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-bold text-danish-navy">{policy.title}</h4>
                      <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${
                        policy.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                        policy.status === 'Advocating' ? 'bg-danish-red/10 text-danish-red' :
                        'bg-slate-blue/10 text-slate-blue'
                      }`}>{policy.status}</span>
                    </div>
                    <p className="text-slate-blue text-sm">{policy.desc}</p>
                  </div>
                  <div className="text-slate-blue text-sm shrink-0">{policy.date}</div>
                </div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal>
            <h3 className="text-2xl font-bold text-danish-navy mb-6">Letters & Submissions</h3>
          </SectionReveal>
          <div className="space-y-4">
            {letters.map((letter, i) => (
              <SectionReveal key={letter.title} delay={i * 0.1}>
                <div className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-danish-red/10 flex items-center justify-center shrink-0">
                    <FileText className="w-6 h-6 text-danish-red" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-danish-navy group-hover:text-danish-red transition-colors">{letter.title}</h4>
                    <p className="text-slate-blue text-sm">{letter.recipients}</p>
                  </div>
                  <div className="flex items-center gap-2 text-slate-blue text-sm shrink-0">
                    <span>{letter.date}</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
