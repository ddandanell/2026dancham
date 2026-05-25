import { Link } from 'react-router-dom';
import {
  TrendingUp, Shield, Users, Lightbulb, Globe, HandshakeIcon,
  ArrowRight, MessageSquare, FileText, HelpCircle, ChevronRight
} from 'lucide-react';
import SEO from '@/components/SEO';
import { FadeIn, StaggerContainer, StaggerItem, SectionLabel } from '@/components/AnimatedSection';

const supportAreas = [
  {
    icon: TrendingUp,
    title: 'Business Development Support',
    description: 'DanCham provides tailored business development support to help members navigate the Indonesian market. From market entry strategy to partner identification, our team offers hands-on assistance.',
    features: ['Market entry strategy', 'Partner identification', 'Local introductions', 'B2B matchmaking']
  },
  {
    icon: Shield,
    title: 'Policy Advocacy',
    description: 'We represent member interests at the government level, engaging with Indonesian ministries and regulators to create a favorable business environment for Danish companies.',
    features: ['Government engagement', 'Regulatory updates', 'SNI advocacy', 'Trade policy input']
  },
  {
    icon: Users,
    title: 'Networking Events',
    description: 'Access exclusive networking events, from intimate coffee mornings to large-scale galas, connecting you with decision-makers across industries.',
    features: ['Coffee mornings', 'Business forums', 'Gala dinners', 'Field trips']
  },
  {
    icon: Lightbulb,
    title: 'Knowledge Sharing',
    description: 'Regular webinars, workshops, and roundtable discussions featuring industry experts on topics ranging from regulatory updates to market trends.',
    features: ['Webinars', 'Workshops', 'Roundtables', 'Industry reports']
  },
  {
    icon: Globe,
    title: 'Embassy Coordination',
    description: 'Close coordination with the Royal Danish Embassy Jakarta ensures members receive consular support, trade delegation access, and diplomatic introductions.',
    features: ['Trade delegations', 'Diplomatic introductions', 'Consular support', 'Government access']
  },
  {
    icon: HandshakeIcon,
    title: 'Nordic Collaboration',
    description: 'Through the Nordic Business Council, members gain access to a broader network spanning Sweden, Norway, Finland, and Denmark.',
    features: ['Nordic Business Council', 'Cross-border events', 'Shared resources', 'Joint advocacy']
  },
];

const faqs = [
  {
    question: 'How can DanCham help my business enter the Indonesian market?',
    answer: 'DanCham offers comprehensive market entry support including local partner identification, regulatory guidance, introductions to key stakeholders, and access to our network of 150+ member companies across industries.'
  },
  {
    question: 'What types of events does DanCham organize?',
    answer: 'We organize a wide range of events including networking coffee mornings, business forums, gala dinners, field trips to member facilities, workshops, and joint events with partner chambers like EuroCham and SwedCham.'
  },
  {
    question: 'How does DanCham advocate for member interests?',
    answer: 'We engage directly with Indonesian government ministries and regulators on behalf of our members. A recent example is our joint advocacy letter to the Minister of Industry regarding SNI implementation issues.'
  },
  {
    question: 'Can non-Danish companies join DanCham?',
    answer: 'Yes, DanCham welcomes Indonesian and international companies that work with Danish businesses or are interested in Danish-Indonesian trade relations.'
  },
];

export default function Support() {
  return (
    <>
      <SEO
        title="Support for Members"
        description="DanCham provides comprehensive support for members including business development, policy advocacy, networking, and knowledge sharing."
        keywords="DanCham support, member benefits, business development Indonesia, policy advocacy, networking"
        canonical="/support"
      />
      <div className="overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center bg-gradient-hero overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/networking-event.jpg')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/90 to-danish-navy/70" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
            <FadeIn>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-px bg-warm-gold" />
                <span className="text-warm-gold text-sm font-medium tracking-[0.2em] uppercase">Member Support</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-bold text-white leading-tight max-w-4xl mb-6">
                How We <span className="text-gradient-gold">Support</span> You
              </h1>
              <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
                DanCham is committed to helping your business thrive in Indonesia through
                comprehensive support services and an unmatched professional network.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Support Areas */}
        <section className="bg-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <FadeIn>
                <SectionLabel text="Our Services" />
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-danish-navy leading-tight">
                  Comprehensive Member Support
                </h2>
              </FadeIn>
            </div>

            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
              {supportAreas.map((area) => (
                <StaggerItem key={area.title}>
                  <div className="bg-off-white rounded-2xl p-8 h-full hover:shadow-xl hover:shadow-danish-navy/5 transition-all duration-500 group card-lift">
                    <div className="w-14 h-14 rounded-2xl bg-danish-navy/5 flex items-center justify-center mb-6 group-hover:bg-warm-gold/10 transition-colors duration-300">
                      <area.icon className="w-6 h-6 text-danish-navy group-hover:text-warm-gold transition-colors" />
                    </div>
                    <h3 className="text-lg font-sora font-semibold text-danish-navy mb-3">{area.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6">{area.description}</p>
                    <ul className="space-y-2">
                      {area.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                          <ChevronRight className="w-4 h-4 text-warm-gold" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-off-white py-24 lg:py-32">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <FadeIn>
                <SectionLabel text="FAQ" />
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-danish-navy leading-tight">
                  Common Questions
                </h2>
              </FadeIn>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-warm-gold/10 flex items-center justify-center shrink-0">
                        <HelpCircle className="w-5 h-5 text-warm-gold" />
                      </div>
                      <div>
                        <h3 className="font-sora font-semibold text-danish-navy mb-2">{faq.question}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-danish-navy py-24 lg:py-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-warm-gold/5 rounded-full blur-[150px]" />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <FadeIn>
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-white leading-tight mb-6">
                  Need Personalized Support?
                </h2>
                <p className="text-white/70 text-lg leading-relaxed mb-8">
                  Our team is ready to help you navigate the Indonesian market and make the most of your DanCham membership.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-warm-gold text-danish-navy font-semibold rounded-full hover:bg-white transition-all duration-500"
                  >
                    Contact Us
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <a
                    href="mailto:admin@dancham.id"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
                  >
                    <MessageSquare className="w-4 h-4" />
                    admin@dancham.id
                  </a>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <FileText className="w-8 h-8 text-warm-gold mb-4" />
                    <div className="text-white font-semibold mb-1">Policy Updates</div>
                    <div className="text-white/50 text-sm">Monthly regulatory briefings</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <Users className="w-8 h-8 text-warm-gold mb-4" />
                    <div className="text-white font-semibold mb-1">Networking</div>
                    <div className="text-white/50 text-sm">40+ events per year</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <Globe className="w-8 h-8 text-warm-gold mb-4" />
                    <div className="text-white font-semibold mb-1">Market Access</div>
                    <div className="text-white/50 text-sm">150+ member network</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <Shield className="w-8 h-8 text-warm-gold mb-4" />
                    <div className="text-white font-semibold mb-1">Advocacy</div>
                    <div className="text-white/50 text-sm">Government engagement</div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
