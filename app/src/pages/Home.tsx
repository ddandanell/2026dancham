import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import SEO from '@/components/SEO';
import { AnimatedCounter } from '@/components/AnimatedSection';
import {
  ArrowRight, Users, Calendar,
  TrendingUp, Award, MapPin, ChevronLeft, ChevronRight,
  Quote, ArrowUpRight, Handshake,
} from 'lucide-react';
import { trpc } from '@/lib/trpc';

function FadeUp({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScaleReveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const stats = [
  { value: 150, suffix: '+', label: 'Members' },
  { value: 40, suffix: '+', label: 'Events / Year' },
  { value: 42, suffix: ' yrs', label: 'Established' },
  { value: 18, suffix: '', label: 'Partner Companies' },
];


const memberLogos = [
  { name: 'Maersk', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Maersk_Logo.svg/120px-Maersk_Logo.svg.png' },
  { name: 'Grundfos', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Grundfos_logo.svg/120px-Grundfos_logo.svg.png' },
  { name: 'Novo Nordisk', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Novo_Nordisk_logo.svg/120px-Novo_Nordisk_logo.svg.png' },
  { name: 'Danfoss', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Danfoss_logo.svg/120px-Danfoss_logo.svg.png' },
  { name: 'FLSmidth', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/FLSmidth_logo.svg/120px-FLSmidth_logo.svg.png' },
  { name: 'DSV', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/DSV_Logo.svg/120px-DSV_Logo.svg.png' },
  { name: 'ISS', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/ISS_Logo.svg/120px-ISS_Logo.svg.png' },
  { name: 'Hempel', img: '' },
  { name: 'AVK', img: '' },
  { name: 'Topsoe', img: '' },
];

function LogoMarquee() {
  const doubled = [...memberLogos, ...memberLogos];
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-danish-navy to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-danish-navy to-transparent z-10 pointer-events-none" />
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        className="flex gap-14 items-center py-6"
      >
        {doubled.map((logo, i) => (
          <div
            key={`${logo.name}-${i}`}
            className="flex-shrink-0 h-10 w-32 flex items-center justify-center opacity-40 hover:opacity-80 transition-opacity duration-300"
          >
            {logo.img ? (
              <img src={logo.img} alt={logo.name} className="max-h-full max-w-full object-contain filter brightness-0 invert" />
            ) : (
              <span className="text-white/50 font-semibold text-sm tracking-wide">{logo.name}</span>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function TestimonialCarousel({ testimonials }: { testimonials: any[] }) {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(0);

  const go = (d: number) => {
    setDir(d);
    setCurrent(p => {
      const n = p + d;
      if (n < 0) return testimonials.length - 1;
      if (n >= testimonials.length) return 0;
      return n;
    });
  };

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [testimonials.length]);

  if (!testimonials.length) return null;
  const t = testimonials[current];

  return (
    <div className="relative max-w-3xl mx-auto">
      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={current}
          custom={dir}
          initial={{ opacity: 0, x: dir > 0 ? 60 : -60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: dir > 0 ? -60 : 60 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <Quote className="w-10 h-10 text-warm-gold/40 mx-auto mb-6" />
          <p className="font-playfair text-xl sm:text-2xl text-white/85 leading-relaxed italic mb-8">
            "{t.quote}"
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-warm-gold/20 border border-warm-gold/30 flex items-center justify-center text-warm-gold font-bold">
              {t.name?.[0]}
            </div>
            <div className="text-left">
              <div className="text-white font-semibold text-sm">{t.name}</div>
              <div className="text-white/40 text-xs">{t.title}{t.company ? `, ${t.company}` : ''}</div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {testimonials.length > 1 && (
        <div className="flex items-center justify-center gap-3 mt-10">
          <button onClick={() => go(-1)} className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-1.5">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => { setDir(i > current ? 1 : -1); setCurrent(i); }}
                className={`h-1 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-warm-gold' : 'w-2 bg-white/20'}`}
              />
            ))}
          </div>
          <button onClick={() => go(1)} className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const txtY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const txtOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const { data: newsData } = trpc.news.list.useQuery({ limit: 3 });
  const { data: eventsData } = trpc.events.list.useQuery({ limit: 3 });
  const { data: testimonialsData } = trpc.pages.testimonials.useQuery();

  const latestNews = (newsData as any)?.items || [];
  const allEvents = (eventsData as any)?.items || [];
  const testimonials = Array.isArray(testimonialsData) ? testimonialsData : (testimonialsData as any)?.items || [];

  const now = new Date();
  const featuredEvent = allEvents.find((e: any) => new Date(e.startDate || e.date) >= now) || allEvents[0];

  return (
    <>
      <SEO
        title="Home"
        description="DanCham connects Danish innovation with Indonesian opportunity. 40+ years of connecting business communities between Denmark and Indonesia."
        keywords="DanCham, Danish Chamber, Denmark Indonesia, business networking, Jakarta, trade, investment"
        canonical="/"
      />
      <div className="overflow-hidden">

        {/* ── HERO ── */}
        <section ref={heroRef} className="relative min-h-[100svh] flex items-end overflow-hidden bg-near-black">

          {/* Parallax background image */}
          <motion.div style={{ scale: imgScale }} className="absolute inset-0 z-0">
            <img
              src="/images/hero-editorial.webp"
              alt="DanCham — Danish business in Indonesia"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Gradient overlay — darker at bottom for text legibility */}
          <div className="absolute inset-0 z-[1] bg-gradient-to-t from-near-black via-near-black/60 to-near-black/20" />
          <div className="absolute inset-0 z-[1] bg-gradient-to-r from-near-black/50 to-transparent" />

          {/* Thin Danish-red accent line top */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-danish-red z-20" />

          {/* Hero content */}
          <motion.div
            style={{ y: txtY, opacity: txtOpacity }}
            className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 lg:pb-28 pt-36"
          >
            <div className="max-w-4xl">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="flex items-center gap-3 mb-8"
              >
                <div className="w-10 h-px bg-warm-gold" />
                <span className="text-warm-gold text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase">
                  Danish Chamber of Commerce — Indonesia
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="font-sora font-bold text-white leading-[1.02] mb-8"
                style={{ fontSize: 'clamp(2.4rem, 6vw, 5.5rem)' }}
              >
                The Natural Center of{' '}
                <span className="font-playfair italic text-gradient-gold">
                  Danish Business
                </span>
                <br />in Indonesia
              </motion.h1>

              {/* Subhead */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-white/60 text-base sm:text-lg max-w-xl leading-relaxed mb-10"
              >
                Connecting Danish innovation with Indonesian opportunity since 1984.
                Join 150+ members shaping bilateral trade in Southeast Asia.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <Link
                  to="/join"
                  className="btn-premium group inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-warm-gold text-danish-navy font-semibold rounded-full text-sm shadow-xl shadow-warm-gold/25 hover:bg-white transition-all duration-400"
                >
                  Join Our Network
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/events"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white/80 text-sm font-semibold hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                >
                  Explore Events
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Floating stat chips — bottom right on desktop */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 1.0 }}
            className="absolute bottom-16 right-5 sm:right-8 lg:right-12 z-10 hidden sm:flex flex-col gap-2.5"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass-dark rounded-xl px-4 py-2.5 flex items-center gap-3">
                <div className="font-sora font-bold text-white text-lg leading-none">
                  {s.value}{s.suffix}
                </div>
                <div className="text-white/40 text-xs">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ── STAT BAR (mobile only, since chips show on desktop) ── */}
        <section className="sm:hidden bg-danish-navy border-b border-white/10">
          <div className="grid grid-cols-2 gap-px bg-white/10">
            {stats.map((s) => (
              <div key={s.label} className="bg-danish-navy px-5 py-5">
                <div className="font-sora font-bold text-gradient-gold text-2xl leading-none mb-1">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <div className="text-white/40 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── MISSION STATEMENT ── */}
        <section className="bg-warm-white py-16 sm:py-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <FadeUp>
              <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16">
                <div className="shrink-0">
                  <div className="w-px h-20 bg-warm-gold mx-auto lg:mx-0 lg:h-24" />
                </div>
                <blockquote className="font-playfair text-2xl sm:text-3xl lg:text-4xl text-danish-navy font-medium leading-snug italic max-w-3xl">
                  "Bridging Scandinavian precision with Indonesian dynamism — for 42 years and counting."
                </blockquote>
                <div className="lg:ml-auto shrink-0">
                  <Link to="/about" className="group inline-flex items-center gap-2 text-danish-navy/60 text-sm font-medium hover:text-danish-navy transition-colors">
                    Our Story
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ── WHAT WE DO — BENTO GRID ── */}
        <section className="bg-off-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

            <div className="mb-14">
              <FadeUp>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-px bg-warm-gold" />
                  <span className="text-warm-gold text-xs font-semibold tracking-[0.2em] uppercase">What We Do</span>
                </div>
                <h2 className="font-sora font-bold text-danish-navy leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
                  Four pillars that power<br className="hidden sm:block" /> bilateral business.
                </h2>
              </FadeUp>
            </div>

            {/* Bento grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

              {/* Large card — Network */}
              <ScaleReveal delay={0} className="lg:col-span-2">
                <div className="relative bg-danish-navy rounded-3xl overflow-hidden h-full min-h-[280px] flex flex-col justify-end p-8 group card-lift">
                  <div className={`absolute inset-0 bg-gradient-to-br from-warm-gold/20 to-transparent`} />
                  <img
                    src="/images/hero-networking-event.webp"
                    alt="Networking"
                    className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-35 transition-opacity duration-700 scale-105"
                  />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-warm-gold/20 flex items-center justify-center mb-5">
                      <Users className="w-6 h-6 text-warm-gold" />
                    </div>
                    <h3 className="font-sora font-bold text-white text-2xl mb-2">Global Network</h3>
                    <p className="text-white/60 text-sm leading-relaxed max-w-sm">
                      Connect with 150+ members across maritime, energy, pharma, and tech spanning Denmark and Indonesia.
                    </p>
                    <Link to="/members" className="inline-flex items-center gap-1.5 text-warm-gold text-sm font-semibold mt-5 group/link">
                      Browse Members
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </ScaleReveal>

              {/* Small card — Events */}
              <ScaleReveal delay={0.08}>
                <div className="relative bg-white rounded-3xl overflow-hidden h-full min-h-[200px] flex flex-col justify-end p-7 group card-lift border border-gray-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-blue/10 to-transparent" />
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-danish-navy/5 flex items-center justify-center mb-4 group-hover:bg-warm-gold/10 transition-colors">
                      <Calendar className="w-5 h-5 text-danish-navy group-hover:text-warm-gold transition-colors" />
                    </div>
                    <h3 className="font-sora font-semibold text-danish-navy mb-1.5">Exclusive Events</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">40+ annual forums, galas, and field trips.</p>
                  </div>
                </div>
              </ScaleReveal>

              {/* Small card — Intelligence */}
              <ScaleReveal delay={0.13}>
                <div className="relative bg-white rounded-3xl overflow-hidden h-full min-h-[200px] flex flex-col justify-end p-7 group card-lift border border-gray-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-danish-red/8 to-transparent" />
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-danish-navy/5 flex items-center justify-center mb-4 group-hover:bg-warm-gold/10 transition-colors">
                      <TrendingUp className="w-5 h-5 text-danish-navy group-hover:text-warm-gold transition-colors" />
                    </div>
                    <h3 className="font-sora font-semibold text-danish-navy mb-1.5">Market Intelligence</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">Expert analysis on bilateral trade and policy.</p>
                  </div>
                </div>
              </ScaleReveal>

              {/* Small card — Advocacy */}
              <ScaleReveal delay={0.18}>
                <div className="relative bg-danish-navy rounded-3xl overflow-hidden h-full min-h-[200px] flex flex-col justify-end p-7 group card-lift">
                  <div className="absolute inset-0 bg-gradient-to-br from-warm-gold/15 to-transparent" />
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                      <Award className="w-5 h-5 text-warm-gold" />
                    </div>
                    <h3 className="font-sora font-semibold text-white mb-1.5">Policy Advocacy</h3>
                    <p className="text-white/50 text-sm leading-relaxed">Your voice at the government level.</p>
                  </div>
                </div>
              </ScaleReveal>

              {/* Small card — Membership CTA */}
              <ScaleReveal delay={0.22}>
                <Link to="/membership" className="relative bg-warm-gold rounded-3xl overflow-hidden h-full min-h-[200px] flex flex-col justify-end p-7 group card-lift block">
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-danish-navy/10 flex items-center justify-center mb-4">
                      <Handshake className="w-5 h-5 text-danish-navy" />
                    </div>
                    <h3 className="font-sora font-semibold text-danish-navy mb-1.5">Become a Member</h3>
                    <p className="text-danish-navy/60 text-sm leading-relaxed">Start from IDR 1,800,000 / year.</p>
                    <div className="flex items-center gap-1 mt-4 text-danish-navy font-semibold text-sm">
                      View Plans
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </ScaleReveal>
            </div>
          </div>
        </section>

        {/* ── FEATURED EVENT ── */}
        {featuredEvent && (
          <section className="bg-white py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
              <FadeUp>
                <div className="flex items-center gap-3 mb-10">
                  <div className="w-8 h-px bg-warm-gold" />
                  <span className="text-warm-gold text-xs font-semibold tracking-[0.2em] uppercase">Featured Event</span>
                </div>
              </FadeUp>

              <ScaleReveal>
                <div className="rounded-3xl overflow-hidden grid lg:grid-cols-5 bg-danish-navy min-h-[480px]">
                  {/* Image panel */}
                  <div className="relative lg:col-span-2 h-60 lg:h-auto overflow-hidden">
                    <img
                      src={featuredEvent.featuredImage || '/images/gala-dinner-event.webp'}
                      alt={featuredEvent.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-danish-navy/50 hidden lg:block" />

                    {/* Date chip */}
                    <div className="absolute top-5 left-5 bg-warm-gold text-danish-navy px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide">
                      {new Date(featuredEvent.startDate || featuredEvent.date) >= now ? 'Upcoming' : 'Recent'}
                    </div>
                  </div>

                  {/* Content panel */}
                  <div className="lg:col-span-3 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
                    {/* Large date numeral */}
                    <div className="font-playfair font-bold text-gradient-gold mb-3 leading-none" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
                      {new Date(featuredEvent.startDate || featuredEvent.date).toLocaleDateString('en-US', { day: 'numeric' })}
                    </div>
                    <div className="text-white/40 text-sm mb-6 uppercase tracking-widest">
                      {new Date(featuredEvent.startDate || featuredEvent.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </div>

                    <h2 className="font-sora font-bold text-white text-2xl sm:text-3xl leading-tight mb-4">
                      {featuredEvent.title}
                    </h2>

                    <p className="text-white/55 text-sm leading-relaxed mb-6 line-clamp-3">
                      {featuredEvent.shortDescription || featuredEvent.description?.replace(/<[^>]*>/g, '').substring(0, 180)}
                    </p>

                    {featuredEvent.venue && (
                      <div className="flex items-center gap-2 text-white/40 text-sm mb-8">
                        <MapPin className="w-4 h-4" />
                        {featuredEvent.venue}
                      </div>
                    )}

                    <Link
                      to="/events"
                      className="btn-premium inline-flex items-center gap-2 self-start px-7 py-3.5 bg-warm-gold text-danish-navy text-sm font-semibold rounded-full hover:bg-white transition-all duration-300"
                    >
                      All Events
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </ScaleReveal>
            </div>
          </section>
        )}

        {/* ── MEMBER LOGOS on dark background ── */}
        <section className="bg-danish-navy py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <FadeUp>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-px bg-warm-gold/60" />
                    <span className="text-warm-gold/80 text-xs font-semibold tracking-[0.2em] uppercase">Our Members</span>
                  </div>
                  <h2 className="font-sora font-bold text-white text-2xl">Trusted by industry leaders.</h2>
                </div>
                <Link to="/members" className="group inline-flex items-center gap-1.5 text-white/50 text-sm hover:text-warm-gold transition-colors shrink-0">
                  View Directory <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </FadeUp>
          </div>
          <LogoMarquee />
        </section>

        {/* ── LATEST NEWS — Editorial layout ── */}
        <section className="bg-off-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
              <FadeUp>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-px bg-warm-gold" />
                  <span className="text-warm-gold text-xs font-semibold tracking-[0.2em] uppercase">News & Insights</span>
                </div>
                <h2 className="font-sora font-bold text-danish-navy" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
                  Latest Updates
                </h2>
              </FadeUp>
              <FadeUp delay={0.1}>
                <Link to="/news" className="group inline-flex items-center gap-1.5 text-danish-navy/60 text-sm font-medium hover:text-danish-navy transition-colors">
                  All News <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </FadeUp>
            </div>

            {latestNews.length > 0 ? (
              <div className="grid lg:grid-cols-3 gap-5">
                {/* Feature article (large) */}
                {latestNews[0] && (
                  <ScaleReveal className="lg:col-span-2">
                    <Link to="/news" className="group block h-full">
                      <div className="relative rounded-3xl overflow-hidden bg-danish-navy h-full min-h-[340px] flex flex-col justify-end card-lift">
                        <img
                          src={latestNews[0].featuredImage || '/images/digital-transformation-conference.webp'}
                          alt={latestNews[0].title}
                          className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-near-black/90 via-near-black/40 to-transparent" />
                        <div className="relative z-10 p-7 sm:p-9">
                          <div className="flex items-center gap-2 mb-4">
                            {latestNews[0].category && (
                              <span className="bg-warm-gold/20 text-warm-gold text-xs font-semibold px-3 py-1 rounded-full">{latestNews[0].category}</span>
                            )}
                            <span className="text-white/35 text-xs">
                              {new Date(latestNews[0].publishedAt || latestNews[0].createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                          </div>
                          <h3 className="font-sora font-bold text-white text-xl sm:text-2xl leading-snug group-hover:text-warm-gold transition-colors mb-3">
                            {latestNews[0].title}
                          </h3>
                          <p className="text-white/55 text-sm line-clamp-2">{latestNews[0].excerpt}</p>
                        </div>
                      </div>
                    </Link>
                  </ScaleReveal>
                )}

                {/* Two smaller articles */}
                <div className="flex flex-col gap-5">
                  {latestNews.slice(1, 3).map((news: any, i: number) => (
                    <ScaleReveal key={news.id} delay={0.08 + i * 0.06} className="flex-1">
                      <Link to="/news" className="group block h-full">
                        <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-warm-gold/20 card-lift h-full flex flex-col">
                          <div className="relative h-40 overflow-hidden">
                            <img
                              src={news.featuredImage || '/images/business-handshake-partnership.webp'}
                              alt={news.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          </div>
                          <div className="p-5 flex-1 flex flex-col">
                            <div className="text-gray-400 text-xs mb-2">
                              {new Date(news.publishedAt || news.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </div>
                            <h3 className="font-sora font-semibold text-danish-navy text-base leading-snug group-hover:text-warm-gold transition-colors line-clamp-2">
                              {news.title}
                            </h3>
                          </div>
                        </div>
                      </Link>
                    </ScaleReveal>
                  ))}
                </div>
              </div>
            ) : (
              /* Placeholder when no news yet */
              <div className="grid lg:grid-cols-3 gap-5">
                {[
                  { title: 'DanCham Annual Gala Dinner — Record Attendance in 2025', cat: 'Events', img: '/images/gala-dinner-event.webp' },
                  { title: 'New Trade Opportunities Between Denmark and Indonesia', cat: 'Trade', img: '/images/digital-transformation-conference.webp' },
                  { title: 'Green Energy Partnership Summit — Jakarta', cat: 'Sustainability', img: '/images/green-energy-sustainability.webp' },
                ].map((item, i) => (
                  <ScaleReveal key={item.title} delay={i * 0.08}>
                    <Link to="/news" className="group block">
                      <div className={`relative rounded-3xl overflow-hidden card-lift ${i === 0 ? 'min-h-[340px] flex flex-col justify-end' : 'bg-white border border-gray-100'}`}>
                        <img src={item.img} alt={item.title} className={`${i === 0 ? 'absolute inset-0 w-full h-full object-cover opacity-45 group-hover:opacity-55 group-hover:scale-105' : 'w-full h-40 object-cover group-hover:scale-105'} transition-all duration-700`} />
                        {i === 0 && <div className="absolute inset-0 bg-gradient-to-t from-near-black/85 to-transparent" />}
                        <div className={`${i === 0 ? 'relative z-10 p-7' : 'p-5'}`}>
                          <span className={`text-xs font-semibold ${i === 0 ? 'text-warm-gold' : 'text-warm-gold'} mb-2 block`}>{item.cat}</span>
                          <h3 className={`font-sora font-semibold ${i === 0 ? 'text-white text-xl' : 'text-danish-navy text-base'} leading-snug group-hover:text-warm-gold transition-colors line-clamp-2`}>{item.title}</h3>
                        </div>
                      </div>
                    </Link>
                  </ScaleReveal>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── TESTIMONIALS on dark ── */}
        {testimonials.length > 0 && (
          <section className="bg-danish-navy py-24 lg:py-32">
            <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
              <FadeUp className="text-center mb-14">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-8 h-px bg-warm-gold/60" />
                  <span className="text-warm-gold/80 text-xs font-semibold tracking-[0.2em] uppercase">Member Voices</span>
                  <div className="w-8 h-px bg-warm-gold/60" />
                </div>
                <h2 className="font-sora font-bold text-white text-3xl sm:text-4xl">What our members say</h2>
              </FadeUp>
              <FadeUp delay={0.1}>
                <TestimonialCarousel testimonials={testimonials} />
              </FadeUp>
            </div>
          </section>
        )}

        {/* ── CTA FINAL ── */}
        <section className="relative overflow-hidden bg-near-black">
          <div className="absolute inset-0">
            <img
              src="/images/jakarta-aerial-golden.webp"
              alt="Jakarta"
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-near-black/50 to-near-black/95" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-28 lg:py-40">
            <div className="max-w-3xl">
              <FadeUp>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-px bg-warm-gold" />
                  <span className="text-warm-gold text-xs font-semibold tracking-[0.25em] uppercase">Get Started</span>
                </div>

                <h2 className="font-playfair italic font-bold text-white leading-tight mb-6" style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)' }}>
                  Ready to expand your<br />
                  <span className="text-gradient-gold">business network?</span>
                </h2>

                <p className="text-white/55 text-lg max-w-xl leading-relaxed mb-10">
                  Join DanCham and connect with a thriving community of Danish and Indonesian business leaders.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/join"
                    className="btn-premium group inline-flex items-center justify-center gap-2.5 px-10 py-4 bg-warm-gold text-danish-navy font-semibold rounded-full text-sm shadow-xl shadow-warm-gold/20 hover:bg-white transition-all duration-400"
                  >
                    Become a Member
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-10 py-4 rounded-full border border-white/20 text-white/75 text-sm font-semibold hover:bg-white/8 hover:border-white/30 transition-all duration-300"
                  >
                    Contact Us
                  </Link>
                </div>
              </FadeUp>
            </div>
          </div>

          {/* Thin red line bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-danish-red" />
        </section>

      </div>
    </>
  );
}
