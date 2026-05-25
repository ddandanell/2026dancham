import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '@/components/SEO';
import { Search, Building2, MapPin, ArrowRight, Users, Globe } from 'lucide-react';
import { trpc } from '@/lib/trpc';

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

const industries = ['All', 'Technology', 'Maritime', 'Energy', 'Food & Beverage', 'Design', 'Finance', 'Manufacturing'];

export default function Members() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeIndustry, setActiveIndustry] = useState('All');

  const { data: membersData, isLoading } = trpc.members.list.useQuery();
  const members = (membersData as any)?.items || [];

  const filteredMembers = members.filter((member: any) => {
    const matchesIndustry = activeIndustry === 'All' || member.industry === activeIndustry;
    const matchesSearch = !searchQuery ||
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.company?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesIndustry && matchesSearch;
  });

  return (
    <>
      <SEO
        title="Members"
        description="DanCham Members — browse our community of Danish and Indonesian companies across technology, maritime, energy, and more."
        keywords="DanCham members, Danish companies Indonesia, member companies, business partners"
        canonical="/members"
      />
      <div className="overflow-hidden">
      {/* ===== HERO ===== */}
      <section className="relative min-h-[50vh] flex items-center bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/networking-cocktail-event.webp')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/90 to-danish-navy/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
          <FadeIn>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-px bg-warm-gold" />
              <span className="text-warm-gold text-sm font-medium tracking-[0.2em] uppercase">Members</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-bold text-white leading-tight max-w-4xl mb-6">
              Our <span className="text-gradient-gold">Community</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              Discover the diverse network of Danish and Indonesian companies that make up the DanCham community.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, value: '150+', label: 'Total Members' },
              { icon: Building2, value: '80+', label: 'Companies' },
              { icon: Globe, value: '12', label: 'Industries' },
              { icon: MapPin, value: '15', label: 'Cities' },
            ].map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.08}>
                <div className="text-center">
                  <div className="text-3xl font-sora font-bold text-danish-navy mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FILTERS ===== */}
      <section className="bg-white border-b border-gray-100 sticky top-20 lg:top-24 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search members..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
              {industries.map((ind) => (
                <button
                  key={ind}
                  onClick={() => setActiveIndustry(ind)}
                  className={`px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    activeIndustry === ind
                      ? 'bg-danish-navy text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== MEMBERS GRID ===== */}
      <section className="bg-off-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="rounded-2xl bg-white h-[300px] animate-pulse" />
              ))}
            </div>
          ) : filteredMembers && filteredMembers.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMembers.map((member: any, i: number) => (
                <FadeIn key={member.id} delay={i * 0.05}>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-danish-navy/5 transition-all duration-500 group card-lift">
                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-danish-navy/5 to-danish-navy/10">
                      {member.logo ? (
                        <img
                          src={member.logo}
                          alt={member.name}
                          className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Building2 className="w-16 h-16 text-danish-navy/20" />
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="font-sora font-semibold text-danish-navy line-clamp-1">{member.name}</h3>
                      </div>
                      <p className="text-warm-gold text-sm font-medium mb-2">{member.industry}</p>
                      {member.company && (
                        <p className="text-gray-600 text-sm mb-3">{member.company}</p>
                      )}
                      {member.location && (
                        <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{member.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-sora font-semibold text-danish-navy mb-2">No Members Found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </div>
          )}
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
                Want to Join This Community?
              </h2>
              <p className="text-lg text-white/70 mb-10">
                Become a member and connect with industry leaders from Denmark and Indonesia.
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
    </>
  );
}
