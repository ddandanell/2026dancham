import { Link } from 'react-router-dom';
import { Globe, ExternalLink, MapPin, HandshakeIcon, ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import { trpc } from '@/lib/trpc';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

const partnerTypes: Record<string, { color: string; bg: string }> = {
  'Nordic Chamber': { color: 'text-blue-600', bg: 'bg-blue-50' },
  'European Chamber': { color: 'text-emerald-600', bg: 'bg-emerald-50' },
  'Embassy': { color: 'text-amber-600', bg: 'bg-amber-50' },
  'International': { color: 'text-purple-600', bg: 'bg-purple-50' },
};

export default function RegionalNetwork() {
  const { data: partnersData } = trpc.partners.list.useQuery();
  const partners = partnersData?.items || [];

  const nordicPartners = partners.filter((p: any) => p.type?.includes('Nordic') || p.type?.includes('Embassy'));
  const europeanPartners = partners.filter((p: any) => p.type?.includes('European'));

  return (
    <>
      <SEO
        title="Regional Network"
        description="DanCham regional network partners including Nordic Business Council, EuroCham, and the Royal Danish Embassy."
        keywords="DanCham network, Nordic Business Council, EuroCham, Danish Embassy Jakarta, business chambers Indonesia"
        canonical="/regional-network"
      />
      <div className="overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center bg-gradient-hero overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/jakarta-golden-hour.jpg')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/90 to-danish-navy/70" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
            <FadeIn>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-px bg-warm-gold" />
                <span className="text-warm-gold text-sm font-medium tracking-[0.2em] uppercase">Partners</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-bold text-white leading-tight max-w-4xl mb-6">
                Regional <span className="text-gradient-gold">Network</span>
              </h1>
              <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
                DanCham is part of a vibrant ecosystem of international business chambers and diplomatic
                missions in Indonesia, giving our members access to an unparalleled global network.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Nordic Partners */}
        <section className="bg-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeIn>
              <div className="flex items-center gap-4 mb-12">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-sora font-bold text-danish-navy">Nordic Partners</h2>
                  <p className="text-gray-600">Collaborating across Denmark, Sweden, Norway & Finland</p>
                </div>
              </div>
            </FadeIn>

            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
              {nordicPartners.map((partner: any) => (
                <StaggerItem key={partner.id}>
                  <div className="group bg-off-white rounded-2xl p-8 hover:shadow-xl hover:shadow-danish-navy/5 transition-all duration-500 card-lift h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center shadow-sm">
                        <Globe className="w-6 h-6 text-danish-navy" />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${partnerTypes[partner.type]?.bg || 'bg-gray-100'} ${partnerTypes[partner.type]?.color || 'text-gray-600'}`}>
                        {partner.type}
                      </span>
                    </div>
                    <h3 className="text-lg font-sora font-semibold text-danish-navy mb-2">{partner.name}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{partner.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      {partner.country && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {partner.country}
                        </span>
                      )}
                    </div>
                    {partner.website && (
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-4 text-sm text-danish-navy font-medium hover:text-warm-gold transition-colors"
                      >
                        Visit Website
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* European Partners */}
        <section className="bg-off-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeIn>
              <div className="flex items-center gap-4 mb-12">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center">
                  <HandshakeIcon className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-sora font-bold text-danish-navy">European Partners</h2>
                  <p className="text-gray-600">European chambers and business councils in Indonesia</p>
                </div>
              </div>
            </FadeIn>

            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
              {europeanPartners.map((partner: any) => (
                <StaggerItem key={partner.id}>
                  <div className="group bg-white rounded-2xl p-8 hover:shadow-xl hover:shadow-danish-navy/5 transition-all duration-500 card-lift h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-xl bg-off-white flex items-center justify-center">
                        <HandshakeIcon className="w-6 h-6 text-danish-navy" />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${partnerTypes[partner.type]?.bg || 'bg-gray-100'} ${partnerTypes[partner.type]?.color || 'text-gray-600'}`}>
                        {partner.type}
                      </span>
                    </div>
                    <h3 className="text-lg font-sora font-semibold text-danish-navy mb-2">{partner.name}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{partner.description}</p>
                    {partner.website && (
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-danish-navy font-medium hover:text-warm-gold transition-colors"
                      >
                        Visit Website
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 bg-[url('/images/networking-cocktail-event.webp')] bg-cover bg-center opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/90 to-danish-navy/80" />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <FadeIn>
                <div className="flex items-center justify-center gap-3 mb-8">
                  <div className="w-8 h-px bg-warm-gold" />
                  <span className="text-warm-gold text-sm font-semibold tracking-[0.2em] uppercase">Collaborate</span>
                  <div className="w-8 h-px bg-warm-gold" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-sora font-bold text-white leading-tight mb-6">
                  Partner With DanCham
                </h2>
                <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">
                  Join our network of chambers, embassies, and business organizations working together
                  to strengthen international trade in Indonesia.
                </p>
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 px-10 py-4 bg-warm-gold text-danish-navy font-semibold rounded-full hover:bg-white transition-all duration-500"
                >
                  Get in Touch
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </FadeIn>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
