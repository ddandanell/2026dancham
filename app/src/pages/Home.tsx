import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import SEO from '@/components/SEO';
import { FadeIn, StaggerContainer, StaggerItem, SectionLabel, AnimatedCounter } from '@/components/AnimatedSection';
import {
  ArrowRight, Users, Calendar, Briefcase, Globe,
  Quote, TrendingUp, Award, ChevronLeft, ChevronRight,
  MapPin, Building2, ChevronDown
} from 'lucide-react';
import { trpc } from '@/lib/trpc';

const stats = [
  { icon: Users, value: 150, suffix: '+', label: 'Active Members' },
  { icon: Calendar, value: 40, suffix: '+', label: 'Events Per Year' },
  { icon: Briefcase, value: 18, suffix: '', label: 'Partner Companies' },
  { icon: Globe, value: 42, suffix: '+', label: 'Years of Service' },
];

const pillars = [
  { icon: Users, title: 'Network Access', desc: 'Connect with 150+ members across industries — from maritime and energy to pharma and tech.' },
  { icon: Calendar, title: 'Exclusive Events', desc: 'Priority access to business forums, networking nights, galas, and field trips across Indonesia.' },
  { icon: TrendingUp, title: 'Market Insights', desc: 'Expert analysis on Danish-Indonesian trade, policy updates, and regulatory changes.' },
  { icon: Award, title: 'Policy Advocacy', desc: 'We represent member interests at the government level, engaging with ministries and regulators.' },
];

const memberLogos = [
  { name: 'Maersk', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Maersk_Logo.svg/120px-Maersk_Logo.svg.png' },
  { name: 'Grundfos', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Grundfos_logo.svg/120px-Grundfos_logo.svg.png' },
  { name: 'Novo Nordisk', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Novo_Nordisk_logo.svg/120px-Novo_Nordisk_logo.svg.png' },
  { name: 'Danfoss', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Danfoss_logo.svg/120px-Danfoss_logo.svg.png' },
  { name: 'FLSmidth', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/FLSmidth_logo.svg/120px-FLSmidth_logo.svg.png' },
  { name: 'Novozymes', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Novozymes_logo.svg/120px-Novozymes_logo.svg.png' },
  { name: 'Topsoe', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Haldor_Topsoe_logo.svg/120px-Haldor_Topsoe_logo.svg.png' },
  { name: 'DSV', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/DSV_Logo.svg/120px-DSV_Logo.svg.png' },
  { name: 'ISS', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/ISS_Logo.svg/120px-ISS_Logo.svg.png' },
  { name: 'Hempel', img: '' },
  { name: 'AVK', img: '' },
  { name: 'Dansk Industri', img: '' },
];

function TestimonialCarousel({ testimonials }: { testimonials: any[] }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrent((prev) => {
      const next = prev + newDirection;
      if (next < 0) return testimonials.length - 1;
      if (next >= testimonials.length) return 0;
      return next;
    });
  };

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  if (!testimonials.length) return null;

  const t = testimonials[current];

  return (
    <div className="relative">
      <div className="overflow-hidden min-h-[280px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-gray-100"
          >
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="shrink-0">
                <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden ring-4 ring-warm-gold/20">
                  {t.photo ? (
                    <img src={t.photo} alt={t.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-danish-navy flex items-center justify-center text-white text-2xl font-bold">
                      {t.name?.[0]}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex-1 text-center lg:text-left">
                <Quote className="w-10 h-10 text-warm-gold/30 mb-4 mx-auto lg:mx-0" />
                <p className="text-lg lg:text-xl text-gray-700 leading-relaxed mb-6">{t.quote}</p>
                <div>
                  <div className="font-semibold text-danish-navy">{t.name}</div>
                  <div className="text-sm text-gray-600">{t.title}{t.company ? `, ${t.company}` : ''}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={() => paginate(-1)}
          className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-danish-navy hover:text-white hover:border-danish-navy transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-danish-navy' : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => paginate(1)}
          className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-danish-navy hover:text-white hover:border-danish-navy transition-all"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function MemberLogoMarquee() {
  const duplicated = [...memberLogos, ...memberLogos];
  return (
    <div className="relative overflow-hidden py-8">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-off-white to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-off-white to-transparent z-10" />
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex gap-12 items-center"
      >
        {duplicated.map((logo, i) => (
          <div
            key={`${logo.name}-${i}`}
            className="flex-shrink-0 h-12 w-32 flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-500"
          >
            {logo.img ? (
              <img src={logo.img} alt={logo.name} className="max-h-full max-w-full object-contain" />
            ) : (
              <span className="text-lg font-bold text-gray-400">{logo.name}</span>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.15]);
  const heroTextY = useTransform(scrollYProgress, [0, 0.5], [0, 80]);

  const { data: newsData } = trpc.news.list.useQuery({ limit: 3 });
  const { data: eventsData } = trpc.events.list.useQuery({ limit: 3 });
  const { data: testimonialsData } = trpc.pages.testimonials.useQuery();

  const latestNews = (newsData as any)?.items || [];
  const upcomingEvents = (eventsData as any)?.items || [];
  const testimonials = Array.isArray(testimonialsData) ? testimonialsData : (testimonialsData as any)?.items || [];

  // Find upcoming events (future dates)
  const now = new Date();
  const upcoming = upcomingEvents.filter((e: any) => new Date(e.startDate || e.date) >= now);
  const past = upcomingEvents.filter((e: any) => new Date(e.startDate || e.date) < now);
  const featuredEvent = upcoming[0] || past[0];

  return (
    <>
      <SEO
        title="Home"
        description="DanCham connects Danish innovation with Indonesian opportunity. 40+ years of connecting business communities between Denmark and Indonesia."
        keywords="DanCham, Danish Chamber, Denmark Indonesia, business networking, Danish business Indonesia, Jakarta, trade, investment"
        canonical="/"
      />
      <div className="overflow-hidden">
        {/* ===== HERO SECTION ===== */}
        <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-danish-navy">
          {/* Background Image with Parallax */}
          <motion.div
            style={{ scale: heroScale, opacity: heroOpacity }}
            className="absolute inset-0 z-0"
          >
            <img
              src="/images/hero-networking-event.webp"
              alt="DanCham Networking Event"
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-danish-navy/70 via-danish-navy/50 to-danish-navy/90" />
          </motion.div>

          {/* Animated Orbs */}
          <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
            <motion.div
              animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-warm-gold/10 blur-[120px]"
            />
            <motion.div
              animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-danish-red/10 blur-[100px]"
            />
          </div>

          {/* Content */}
          <motion.div
            style={{ y: heroTextY, opacity: heroOpacity }}
            className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40"
          >
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex items-center gap-3 mb-8"
              >
                <div className="w-12 h-px bg-warm-gold" />
                <span className="text-warm-gold text-sm font-medium tracking-[0.2em] uppercase">
                  Danish Chamber of Commerce
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-sora font-bold text-white leading-[1.05] mb-8"
              >
                The Natural Center of{' '}
                <span className="text-gradient-gold">Danish Business</span>{' '}
                in Indonesia
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-lg lg:text-xl text-white/70 leading-relaxed max-w-2xl mb-12"
              >
                Connecting Danish innovation with Indonesian opportunity since 1984.
                Join 150+ members shaping the future of bilateral trade in Southeast Asia.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/join"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-warm-gold text-danish-navy font-semibold rounded-full hover:bg-white transition-all duration-500 shadow-xl shadow-warm-gold/20 hover:shadow-2xl"
                >
                  Join Our Network
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/events"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                >
                  Explore Events
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
              <ChevronDown className="w-5 h-5 text-white/40" />
            </motion.div>
          </motion.div>
        </section>

        {/* ===== STATS BAR ===== */}
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-16">
              {stats.map((stat, i) => (
                <FadeIn key={stat.label} delay={i * 0.1}>
                  <div className="text-center group">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-danish-navy/5 mb-4 group-hover:bg-warm-gold/10 transition-colors duration-300">
                      <stat.icon className="w-6 h-6 text-danish-navy group-hover:text-warm-gold transition-colors" />
                    </div>
                    <div className="text-3xl lg:text-4xl font-sora font-bold text-danish-navy mb-1">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PILLARS / WHAT WE DO ===== */}
        <section className="bg-off-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <FadeIn>
                <SectionLabel text="What We Do" />
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-danish-navy leading-tight mb-6">
                  Empowering Business{' '}
                  <span className="text-gradient-navy">Growth</span> Across Borders
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  DanCham provides a comprehensive platform for Danish and Indonesian businesses
                  to connect, collaborate, and thrive in one of the world's most dynamic economic regions.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/membership"
                    className="group inline-flex items-center gap-2 text-danish-navy font-semibold hover:text-warm-gold transition-colors"
                  >
                    Explore Membership Benefits
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </FadeIn>

              <StaggerContainer className="grid sm:grid-cols-2 gap-6" staggerDelay={0.1}>
                {pillars.map((feature) => (
                  <StaggerItem key={feature.title}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-danish-navy/5 transition-all duration-500 group card-lift h-full">
                      <div className="w-12 h-12 rounded-xl bg-danish-navy/5 flex items-center justify-center mb-4 group-hover:bg-warm-gold/10 transition-colors duration-300">
                        <feature.icon className="w-5 h-5 text-danish-navy group-hover:text-warm-gold transition-colors" />
                      </div>
                      <h3 className="font-sora font-semibold text-danish-navy mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* ===== FEATURED EVENT ===== */}
        {featuredEvent && (
          <section className="bg-white py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <FadeIn>
                <div className="grid lg:grid-cols-2 gap-12 items-center bg-danish-navy rounded-3xl overflow-hidden">
                  <div className="relative h-80 lg:h-[500px] overflow-hidden">
                    <img
                      src={featuredEvent.featuredImage || '/images/event-default.webp'}
                      alt={featuredEvent.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/50 to-transparent lg:hidden" />
                    <div className="absolute top-6 left-6 bg-warm-gold text-danish-navy rounded-xl px-4 py-2 font-semibold text-sm">
                      {upcoming.includes(featuredEvent) ? 'Upcoming Event' : 'Latest Event'}
                    </div>
                  </div>
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-3 text-warm-gold text-sm mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(featuredEvent.startDate || featuredEvent.date).toLocaleDateString('en-US', {
                          weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
                        })}
                      </span>
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-sora font-bold text-white leading-tight mb-4">
                      {featuredEvent.title}
                    </h2>
                    <p className="text-white/70 leading-relaxed mb-6">
                      {featuredEvent.shortDescription || featuredEvent.description?.replace(/<[^>]*>/g, '').substring(0, 200)}...
                    </p>
                    <div className="flex flex-wrap gap-4 mb-8">
                      {featuredEvent.venue && (
                        <div className="flex items-center gap-2 text-white/50 text-sm">
                          <MapPin className="w-4 h-4" />
                          {featuredEvent.venue}
                        </div>
                      )}
                      {featuredEvent.eventType && (
                        <div className="flex items-center gap-2 text-white/50 text-sm">
                          <Building2 className="w-4 h-4" />
                          {featuredEvent.eventType}
                        </div>
                      )}
                    </div>
                    <Link
                      to="/events"
                      className="group inline-flex items-center gap-3 px-8 py-4 bg-warm-gold text-danish-navy font-semibold rounded-full hover:bg-white transition-all duration-500"
                    >
                      View All Events
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            </div>
          </section>
        )}

        {/* ===== MEMBER LOGOS MARQUEE ===== */}
        <section className="bg-off-white py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeIn>
              <div className="text-center mb-10">
                <SectionLabel text="Our Members" />
                <h2 className="text-3xl lg:text-4xl font-sora font-bold text-danish-navy">
                  Trusted by Industry Leaders
                </h2>
              </div>
            </FadeIn>
          </div>
          <MemberLogoMarquee />
          <div className="text-center mt-8">
            <Link
              to="/members"
              className="inline-flex items-center gap-2 text-danish-navy font-semibold hover:text-warm-gold transition-colors"
            >
              View Full Member Directory
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* ===== LATEST NEWS ===== */}
        <section className="bg-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16">
              <FadeIn>
                <SectionLabel text="News & Insights" />
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-danish-navy leading-tight">
                  Latest Updates
                </h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <Link
                  to="/news"
                  className="group inline-flex items-center gap-2 text-danish-navy font-medium mt-6 lg:mt-0 hover:text-warm-gold transition-colors"
                >
                  View All News
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </FadeIn>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestNews?.slice(0, 3).map((news: any, i: number) => (
                <FadeIn key={news.id} delay={i * 0.1}>
                  <Link to={`/news`} className="group block">
                    <div className="rounded-2xl overflow-hidden border border-gray-100 hover:border-warm-gold/30 transition-all duration-500 bg-white shadow-sm hover:shadow-xl hover:shadow-danish-navy/5 card-lift">
                      <div className="relative h-52 overflow-hidden">
                        <img
                          src={news.featuredImage || '/images/news-default.webp'}
                          alt={news.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute top-4 left-4 bg-danish-navy text-white rounded-lg px-3 py-1.5">
                          <span className="text-xs font-medium">{news.category}</span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-3 text-gray-500 text-sm mb-3">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(news.createdAt || news.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <h3 className="text-danish-navy font-sora font-semibold text-lg mb-2 group-hover:text-warm-gold transition-colors line-clamp-2">
                          {news.title}
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-2">{news.excerpt}</p>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section className="bg-off-white py-24 lg:py-32">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <FadeIn>
                <SectionLabel text="Testimonials" />
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-danish-navy leading-tight">
                  What Our Members Say
                </h2>
              </FadeIn>
            </div>
            <FadeIn>
              <TestimonialCarousel testimonials={testimonials} />
            </FadeIn>
          </div>
        </section>

        {/* ===== CTA SECTION ===== */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 bg-[url('/images/jakarta-golden-hour.jpg')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/90 to-danish-navy/70" />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <FadeIn>
                <div className="flex items-center justify-center gap-3 mb-8">
                  <div className="w-8 h-px bg-warm-gold" />
                  <span className="text-warm-gold text-sm font-semibold tracking-[0.2em] uppercase">Get Started</span>
                  <div className="w-8 h-px bg-warm-gold" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-white leading-tight mb-6">
                  Ready to Expand Your Business Network?
                </h2>
                <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">
                  Join DanCham today and connect with a thriving community of Danish and Indonesian business leaders.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/join"
                    className="group inline-flex items-center justify-center gap-3 px-10 py-4 bg-warm-gold text-danish-navy font-semibold rounded-full hover:bg-white transition-all duration-500 shadow-xl shadow-warm-gold/20"
                  >
                    Become a Member
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-10 py-4 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
                  >
                    Contact Us
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
