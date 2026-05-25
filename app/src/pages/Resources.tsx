import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, Video, FileText, Download, ExternalLink } from 'lucide-react';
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

const guides = [
  { title: 'Doing Business in Indonesia 2026', type: 'Guide', size: '4.2 MB', desc: 'Comprehensive guide covering legal, tax, and regulatory requirements for foreign investors.' },
  { title: 'Indonesia Tax Incentives Overview', type: 'Guide', size: '2.1 MB', desc: 'Detailed breakdown of available tax holidays, exemptions, and incentives for Danish companies.' },
  { title: 'HR & Labor Law Compliance', type: 'Guide', size: '3.5 MB', desc: 'Essential guide to Indonesian labor laws, employment contracts, and compliance requirements.' },
  { title: 'Green Energy Investment Roadmap', type: 'Guide', size: '5.8 MB', desc: 'Strategic analysis of renewable energy opportunities and regulatory landscape in Indonesia.' },
];

const videos = [
  { title: 'DanCham Annual Review 2025', duration: '12:30', desc: 'Highlights from a year of connecting Danish and Indonesian businesses.' },
  { title: 'Nordic Business Forum Jakarta', duration: '45:00', desc: 'Full recording of the keynote presentations and panel discussions.' },
  { title: 'Member Success Stories', duration: '8:45', desc: 'Interviews with members sharing their experience and growth through DanCham.' },
];

const newsletters = [
  { title: 'DanCham Monthly - May 2026', date: 'May 2026', desc: 'Nordic Business Forum recap, new members spotlight, and upcoming events.' },
  { title: 'DanCham Monthly - April 2026', date: 'April 2026', desc: 'Green energy partnerships, tax incentive updates, and member directory launch.' },
  { title: 'DanCham Monthly - March 2026', date: 'March 2026', desc: 'Q1 business review, advocacy updates, and event calendar.' },
];

export default function Resources() {
  return (
    <>
      <SEO
        title="Resources"
        description="DanCham resources — guides, videos, and newsletters for Danish businesses operating in Indonesia."
        keywords="DanCham resources, doing business Indonesia, tax incentives Indonesia, labor law Indonesia"
        canonical="/resources"
      />
      <div className="overflow-hidden">
      <section className="relative py-32 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-warm-gold rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-danish-red rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionReveal>
            <div className="text-center max-w-4xl mx-auto">
              <span className="text-warm-gold font-semibold text-sm uppercase tracking-widest mb-4 block">Resources</span>
              <h1 className="text-5xl md:text-7xl font-bold text-white font-playfair mb-6 leading-tight">
                Knowledge <span className="text-gradient-gold">Hub</span>
              </h1>
              <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
                Access guides, reports, videos, and newsletters to stay informed about Danish-Indonesian business.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          {/* Guides */}
          <div>
            <SectionReveal>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-danish-navy/5 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-danish-navy" />
                </div>
                <h2 className="text-3xl font-bold text-danish-navy font-playfair">Business Guides</h2>
              </div>
            </SectionReveal>
            <div className="grid md:grid-cols-2 gap-6">
              {guides.map((guide, i) => (
                <SectionReveal key={guide.title} delay={i * 0.1}>
                  <div className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all group cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <span className="px-2 py-1 bg-warm-gold/10 text-warm-gold text-xs font-bold rounded uppercase">{guide.type}</span>
                      <span className="text-slate-blue text-xs">{guide.size}</span>
                    </div>
                    <h3 className="font-bold text-danish-navy mb-2 group-hover:text-danish-red transition-colors">{guide.title}</h3>
                    <p className="text-slate-blue text-sm mb-4">{guide.desc}</p>
                    <div className="flex items-center gap-2 text-danish-navy font-semibold text-sm">
                      <Download className="w-4 h-4" /> Download PDF
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Videos */}
          <div>
            <SectionReveal>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-danish-navy/5 flex items-center justify-center">
                  <Video className="w-5 h-5 text-danish-navy" />
                </div>
                <h2 className="text-3xl font-bold text-danish-navy font-playfair">Videos</h2>
              </div>
            </SectionReveal>
            <div className="grid md:grid-cols-3 gap-6">
              {videos.map((video, i) => (
                <SectionReveal key={video.title} delay={i * 0.1}>
                  <div className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all group cursor-pointer">
                    <div className="relative h-48 bg-danish-navy/5 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-danish-red/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Video className="w-7 h-7 text-white" />
                      </div>
                      <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/60 text-white text-xs rounded">{video.duration}</div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-danish-navy mb-2 group-hover:text-danish-red transition-colors">{video.title}</h3>
                      <p className="text-slate-blue text-sm">{video.desc}</p>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Newsletters */}
          <div>
            <SectionReveal>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-danish-navy/5 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-danish-navy" />
                </div>
                <h2 className="text-3xl font-bold text-danish-navy font-playfair">Newsletters</h2>
              </div>
            </SectionReveal>
            <div className="space-y-4">
              {newsletters.map((nl, i) => (
                <SectionReveal key={nl.title} delay={i * 0.1}>
                  <div className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-danish-red/10 flex items-center justify-center shrink-0">
                      <FileText className="w-6 h-6 text-danish-red" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-danish-navy group-hover:text-danish-red transition-colors">{nl.title}</h3>
                      <p className="text-slate-blue text-sm">{nl.desc}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-slate-blue text-sm">{nl.date}</span>
                      <ExternalLink className="w-4 h-4 text-slate-blue" />
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
