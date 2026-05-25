import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import SEO from '@/components/SEO';
import { trpc } from '@/lib/trpc';
import { FadeIn, StaggerContainer, StaggerItem, SectionLabel } from '@/components/AnimatedSection';
import {
  ArrowRight, Target, Eye, Lightbulb,
  Globe, Shield, Award, TrendingUp, HandshakeIcon, Linkedin, Mail, X
} from 'lucide-react';

const values = [
  { icon: HandshakeIcon, title: 'Collaboration', desc: 'We believe in the power of partnership and mutual growth between Danish and Indonesian businesses.' },
  { icon: Shield, title: 'Integrity', desc: 'We uphold the highest standards of transparency, honesty, and ethical conduct in all our operations.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'We embrace forward-thinking approaches to drive sustainable business development and digital transformation.' },
  { icon: Globe, title: 'Inclusivity', desc: 'We welcome businesses of all sizes and industries, fostering a diverse and vibrant community.' },
  { icon: Award, title: 'Excellence', desc: 'We strive for the highest quality in our events, services, and member support.' },
  { icon: TrendingUp, title: 'Growth', desc: 'We are committed to creating opportunities that drive tangible business results for our members.' },
];

const timeline = [
  { year: '1984', title: 'Danish Business Association', desc: 'The Danish Business Association (DBA) was established in Indonesia, laying the foundation for Danish business representation.' },
  { year: '2000', title: 'Evolution to DanCham', desc: 'The organization evolved into the Danish-Indonesian Business Chamber (DanCham), modernizing its structure and mission.' },
  { year: '2010', title: 'Regional Growth', desc: 'Extended presence to Surabaya and Bali, covering key Indonesian markets beyond Jakarta.' },
  { year: '2015', title: 'Digital Transformation', desc: 'Launched online platform and virtual events to connect members nationwide.' },
  { year: '2020', title: 'Pandemic Resilience', desc: 'Pivoted to virtual networking with 40+ online events, maintaining member engagement throughout COVID-19.' },
  { year: '2024', title: 'New Era', desc: 'Celebrated 150+ members and launched strategic partnerships with government bodies and Nordic chambers.' },
];

function BoardMemberModal({ member, onClose }: { member: any; onClose: () => void }) {
  if (!member) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-danish-navy/60 backdrop-blur-sm" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid md:grid-cols-[280px_1fr]">
            <div className="relative h-64 md:h-auto bg-gradient-to-br from-danish-navy to-danish-navy/80">
              {member.photo ? (
                <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-6xl font-sora font-bold text-white/20">
                    {member.name?.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-danish-navy/60 via-transparent to-transparent" />
            </div>

            <div className="p-8">
              <div className="mb-1">
                <span className="text-warm-gold text-sm font-semibold">{member.role}</span>
              </div>
              <h3 className="text-2xl font-sora font-bold text-danish-navy mb-1">{member.name}</h3>
              {member.title && <p className="text-gray-600 mb-4">{member.title}</p>}
              {member.bio && <p className="text-gray-600 leading-relaxed mb-6">{member.bio}</p>}

              <div className="flex items-center gap-3">
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-danish-navy/5 text-danish-navy text-sm font-medium hover:bg-danish-navy hover:text-white transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                )}
                {member.linkedinUrl && (
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0077b5]/10 text-[#0077b5] text-sm font-medium hover:bg-[#0077b5] hover:text-white transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function About() {
  const { data: boardData } = trpc.board.list.useQuery();
  const boardMembers = boardData?.items || [];
  const [selectedMember, setSelectedMember] = useState<any>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      <SEO
        title="About Us"
        description="Learn about DanCham — founded in 1984, the Danish-Indonesian Business Chamber connects Danish innovation with Indonesian opportunity."
        keywords="DanCham, about DanCham, Danish Chamber history, Denmark Indonesia business, DBA, Jakarta"
        canonical="/about"
      />
      <div className="overflow-hidden">
        {/* ===== HERO ===== */}
        <section ref={heroRef} className="relative min-h-[70vh] flex items-center bg-gradient-hero overflow-hidden">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0">
            <img
              src="/images/about-hero-generated.jpg"
              alt="DanCham Community"
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-danish-navy/70 via-danish-navy/50 to-danish-navy/80" />
          </motion.div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
            <FadeIn>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-px bg-warm-gold" />
                <span className="text-warm-gold text-sm font-medium tracking-[0.2em] uppercase">About Us</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-bold text-white leading-tight max-w-4xl mb-6">
                Building Bridges, <br />
                <span className="text-gradient-gold">Creating Impact</span>
              </h1>
              <p className="text-lg lg:text-xl text-white/70 max-w-2xl leading-relaxed">
                Founded on the roots of the Danish Business Association (DBA) since 1984, DanCham has evolved
                into the natural center of the Danish business community in Indonesia.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ===== ABOUT DANCHAM ===== */}
        <section className="bg-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-16">
              <div className="lg:col-span-2">
                <FadeIn>
                  <SectionLabel text="About DanCham" />
                  <h2 className="text-4xl lg:text-5xl font-sora font-bold text-danish-navy leading-tight">
                    Bridging Danish & Indonesian Business
                  </h2>
                </FadeIn>
              </div>
              <div className="lg:col-span-3 space-y-6">
                <FadeIn delay={0.1}>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    The Danish-Indonesian Business Chamber, also known as DANCHAM, is founded on the roots
                    of the Danish Business Association (DBA), that stretches back to 1984. Since then the
                    organization has evolved into a new and more modernized version, with a strong aim to be
                    the natural center of the Danish Business community in Indonesia.
                  </p>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    The organization's main purpose is to create a broad platform for Danish and their
                    Indonesian business partners promoting trade, investment and services between Denmark
                    and Indonesia. We facilitate this vision through a dynamic network forum and series of
                    events, maintaining close ties to regional peers, other Nordic business chambers in
                    Indonesia and the Danish trade council under Embassy of Denmark located in Jakarta.
                  </p>
                </FadeIn>
                <FadeIn delay={0.3}>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    DANCHAM is an independent non-profit organization, where all membership proceeds are
                    being channeled back to benefit our members. Our goal is to ignite inspiration and
                    ensure access to knowledge by facilitating professional and social events in a non-formal
                    setting.
                  </p>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* ===== MISSION & VISION ===== */}
        <section className="bg-off-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <FadeIn>
                <div className="bg-white rounded-3xl p-10 lg:p-12 relative overflow-hidden group hover:shadow-xl transition-shadow duration-500 h-full">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-warm-gold/10 rounded-full blur-3xl group-hover:bg-warm-gold/20 transition-colors" />
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-danish-navy/5 flex items-center justify-center mb-8">
                      <Target className="w-6 h-6 text-warm-gold" />
                    </div>
                    <h3 className="text-2xl font-sora font-bold text-danish-navy mb-4">Our Mission</h3>
                    <p className="text-gray-600 leading-relaxed">
                      To create a broad platform for Danish and Indonesian business partners, promoting
                      trade, investment and services between Denmark and Indonesia through dynamic networking
                      forums and professional events.
                    </p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="bg-white rounded-3xl p-10 lg:p-12 relative overflow-hidden group hover:shadow-xl transition-shadow duration-500 h-full">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-danish-red/10 rounded-full blur-3xl group-hover:bg-danish-red/20 transition-colors" />
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-danish-navy/5 flex items-center justify-center mb-8">
                      <Eye className="w-6 h-6 text-warm-gold" />
                    </div>
                    <h3 className="text-2xl font-sora font-bold text-danish-navy mb-4">Our Vision</h3>
                    <p className="text-gray-600 leading-relaxed">
                      To be the natural center of the Danish business community in Indonesia — igniting
                      inspiration, ensuring access to knowledge, and strengthening Danish business presence
                      through collaboration and shared success.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ===== VALUES ===== */}
        <section className="bg-off-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <FadeIn>
                <SectionLabel text="Our Values" />
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-danish-navy leading-tight">
                  Principles That Guide Us
                </h2>
              </FadeIn>
            </div>

            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
              {values.map((value) => (
                <StaggerItem key={value.title}>
                  <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:shadow-danish-navy/5 transition-all duration-500 h-full group card-lift">
                    <div className="w-14 h-14 rounded-2xl bg-danish-navy/5 flex items-center justify-center mb-6 group-hover:bg-warm-gold/10 transition-colors duration-300">
                      <value.icon className="w-6 h-6 text-danish-navy group-hover:text-warm-gold transition-colors" />
                    </div>
                    <h3 className="text-lg font-sora font-semibold text-danish-navy mb-3">{value.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* ===== TIMELINE ===== */}
        <section id="timeline" className="bg-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <FadeIn>
                <SectionLabel text="Our Journey" />
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-danish-navy leading-tight">
                  Milestones & Achievements
                </h2>
              </FadeIn>
            </div>

            <div className="relative">
              <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gray-200 lg:-translate-x-px" />

              <div className="space-y-12">
                {timeline.map((item, i) => (
                  <FadeIn key={item.year} delay={i * 0.1}>
                    <div className={`relative flex items-start gap-8 lg:gap-16 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                      <div className="absolute left-8 lg:left-1/2 w-4 h-4 rounded-full bg-warm-gold border-4 border-white shadow-lg z-10 -translate-x-1/2 mt-2" />

                      <div className={`ml-20 lg:ml-0 lg:w-1/2 ${i % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16'}`}>
                        <div className="bg-off-white rounded-2xl p-6 lg:p-8 hover:shadow-lg transition-shadow duration-300">
                          <span className="text-warm-gold font-sora font-bold text-lg">{item.year}</span>
                          <h3 className="text-xl font-sora font-semibold text-danish-navy mt-2 mb-3">{item.title}</h3>
                          <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>

                      <div className="hidden lg:block lg:w-1/2" />
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== BOARD MEMBERS ===== */}
        <section id="board" className="bg-off-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <FadeIn>
                <SectionLabel text="Leadership" />
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-danish-navy leading-tight">
                  Our Board
                </h2>
                <p className="text-gray-600 mt-4">
                  Meet the dedicated professionals guiding DanCham's mission to strengthen Danish-Indonesian business relations.
                </p>
              </FadeIn>
            </div>

            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.08}>
              {boardMembers.map((member: any) => (
                <StaggerItem key={member.id}>
                  <button
                    onClick={() => setSelectedMember(member)}
                    className="w-full text-left bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group card-lift"
                  >
                    <div className="relative h-72 overflow-hidden bg-gradient-to-br from-danish-navy to-danish-navy/80">
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-5xl font-sora font-bold text-white/20">
                            {member.name?.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-danish-navy/80 via-danish-navy/20 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="inline-block px-3 py-1 bg-warm-gold/90 text-danish-navy text-xs font-semibold rounded-full mb-2">
                          {member.role}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-sora font-semibold text-danish-navy">{member.name}</h3>
                      {member.title && (
                        <p className="text-gray-600 text-sm mt-1 line-clamp-1">{member.title}</p>
                      )}
                      <div className="flex items-center gap-3 mt-3">
                        {member.email && (
                          <span className="text-gray-400 text-xs hover:text-danish-navy transition-colors">
                            <Mail className="w-3.5 h-3.5 inline mr-1" />
                            {member.email}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 bg-[url('/images/networking-cocktail-event.webp')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/90 to-danish-navy/80" />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <FadeIn>
                <div className="flex items-center justify-center gap-3 mb-8">
                  <div className="w-8 h-px bg-warm-gold" />
                  <span className="text-warm-gold text-sm font-semibold tracking-[0.2em] uppercase">Join Us</span>
                  <div className="w-8 h-px bg-warm-gold" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-white leading-tight mb-6">
                  Be Part of Our Growing Community
                </h2>
                <p className="text-lg text-white/70 mb-10">
                  Connect with industry leaders, expand your network, and unlock new opportunities.
                </p>
                <Link
                  to="/join"
                  className="group inline-flex items-center gap-3 px-10 py-4 bg-warm-gold text-danish-navy font-semibold rounded-full hover:bg-white transition-all duration-500"
                >
                  Become a Member
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </FadeIn>
            </div>
          </div>
        </section>
      </div>

      {selectedMember && (
        <BoardMemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
      )}
    </>
  );
}
