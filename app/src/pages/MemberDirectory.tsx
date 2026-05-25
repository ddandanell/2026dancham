import { useState } from 'react';
import { Search, Building2, MapPin, Globe, Mail, Phone, ExternalLink, Crown, Filter } from 'lucide-react';
import { trpc } from '../lib/trpc';
import SEO from '@/components/SEO';
import { FadeIn, StaggerContainer, StaggerItem, SectionLabel } from '@/components/AnimatedSection';

const tierConfig: Record<string, { gradient: string; label: string; icon: string }> = {
  platinum: { gradient: 'from-slate-700 via-slate-500 to-gray-400', label: 'Platinum Partner', icon: 'Crown' },
  gold: { gradient: 'from-yellow-500 via-amber-400 to-yellow-600', label: 'Gold Partner', icon: 'Star' },
  silver: { gradient: 'from-gray-400 via-gray-300 to-gray-500', label: 'Silver Partner', icon: 'Award' },
  bronze: { gradient: 'from-amber-700 via-amber-600 to-amber-800', label: 'Bronze Partner', icon: 'Medal' },
  startup: { gradient: 'from-emerald-500 via-emerald-400 to-teal-500', label: 'Startup', icon: 'Rocket' },
};

const industries = ['All', 'Manufacturing', 'Shipping & Logistics', 'Pharmaceuticals', 'Consulting', 'Engineering', 'Biotechnology', 'Defense & Security', 'Industry Association', 'Facility Services', 'Chemicals & Energy'];

export default function MemberDirectory() {
  const [search, setSearch] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');

  const { data: membersData } = trpc.members.list.useQuery({
    search: search || undefined,
    tier: selectedTier || undefined,
    limit: 100,
  });

  const tiers = ['platinum', 'gold', 'silver', 'bronze', 'startup'];

  const filteredMembers = membersData?.items?.filter((m: any) => {
    if (selectedIndustry === 'All') return true;
    return m.industry === selectedIndustry;
  });

  return (
    <>
      <SEO
        title="Member Directory"
        description="DanCham Member Directory — browse our network of Danish and Indonesian companies, partners, and business professionals."
        keywords="DanCham members, Danish companies Indonesia, member directory, business partners Indonesia"
        canonical="/members"
      />
      <div className="overflow-hidden">
        {/* Hero */}
        <section className="relative py-32 bg-gradient-hero overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 right-20 w-96 h-96 bg-warm-gold rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-20 w-72 h-72 bg-danish-red rounded-full blur-3xl" />
          </div>
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <FadeIn>
              <div className="text-center max-w-4xl mx-auto">
                <SectionLabel text="Directory" />
                <h1 className="text-5xl md:text-7xl font-bold text-white font-sora mb-6 leading-tight">
                  Member <span className="text-gradient-gold">Directory</span>
                </h1>
                <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
                  Discover our network of Danish and Indonesian companies driving bilateral trade and investment across Southeast Asia.
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="py-12 px-6 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search companies..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none transition-all"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => { setSelectedTier(''); setSelectedIndustry('All'); }}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${!selectedTier && selectedIndustry === 'All' ? 'bg-danish-navy text-white' : 'bg-gray-100 text-gray-600 hover:bg-danish-navy/10'}`}
                >
                  All
                </button>
                {tiers.map(tier => (
                  <button
                    key={tier}
                    onClick={() => setSelectedTier(tier === selectedTier ? '' : tier)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition-all capitalize ${selectedTier === tier ? 'bg-danish-navy text-white' : 'bg-gray-100 text-gray-600 hover:bg-danish-navy/10'}`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            {/* Industry Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {industries.map(ind => (
                <button
                  key={ind}
                  onClick={() => setSelectedIndustry(ind)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    selectedIndustry === ind
                      ? 'bg-warm-gold text-danish-navy'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-off-white py-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                <span className="font-semibold text-danish-navy">{filteredMembers?.length || 0}</span> companies
              </div>
              {selectedTier && (
                <button
                  onClick={() => setSelectedTier('')}
                  className="flex items-center gap-1 text-warm-gold hover:text-danish-navy transition-colors"
                >
                  <Filter className="w-3 h-3" />
                  Clear tier filter
                </button>
              )}
              {selectedIndustry !== 'All' && (
                <button
                  onClick={() => setSelectedIndustry('All')}
                  className="flex items-center gap-1 text-warm-gold hover:text-danish-navy transition-colors"
                >
                  <Filter className="w-3 h-3" />
                  Clear industry filter
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Members Grid */}
        <section className="py-16 px-6 bg-off-white">
          <div className="max-w-7xl mx-auto">
            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.06}>
              {filteredMembers?.map((member: any) => {
                const tier = tierConfig[member.tier || 'bronze'];
                return (
                  <StaggerItem key={member.id}>
                    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-danish-navy/5 transition-all duration-500 hover:-translate-y-1">
                      <div className={`h-1.5 bg-gradient-to-r ${tier.gradient}`} />
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-16 h-16 rounded-xl bg-danish-navy/5 flex items-center justify-center overflow-hidden">
                            {member.logo ? (
                              <img src={member.logo} alt={member.companyName} loading="lazy" className="w-full h-full object-contain p-2" />
                            ) : (
                              <span className="text-2xl font-bold text-danish-navy">{member.companyName[0]}</span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-danish-navy/5 to-transparent rounded-full">
                            <Crown className="w-3 h-3 text-warm-gold" />
                            <span className="text-xs font-bold text-danish-navy capitalize">{member.tier}</span>
                          </div>
                        </div>
                        <h3 className="text-lg font-bold text-danish-navy mb-1">{member.companyName}</h3>
                        <p className="text-warm-gold text-sm font-medium mb-3">{tier.label}</p>
                        <p className="text-gray-600 text-sm line-clamp-2 mb-4">{member.description || member.industry}</p>
                        <div className="space-y-2 mb-4">
                          {member.industry && (
                            <div className="flex items-center gap-2 text-gray-600 text-sm">
                              <Building2 className="w-4 h-4 text-gray-400" /> {member.industry}
                            </div>
                          )}
                          {member.country && (
                            <div className="flex items-center gap-2 text-gray-600 text-sm">
                              <MapPin className="w-4 h-4 text-gray-400" /> {member.country}
                            </div>
                          )}
                          {member.employees && (
                            <div className="flex items-center gap-2 text-gray-600 text-sm">
                              <Globe className="w-4 h-4 text-gray-400" /> {member.employees} employees
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                          {member.website && (
                            <a href={member.website} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-danish-navy/5 flex items-center justify-center text-gray-600 hover:bg-danish-navy hover:text-white transition-all">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          {member.email && (
                            <a href={`mailto:${member.email}`} className="w-8 h-8 rounded-lg bg-danish-navy/5 flex items-center justify-center text-gray-600 hover:bg-danish-navy hover:text-white transition-all">
                              <Mail className="w-4 h-4" />
                            </a>
                          )}
                          {member.phone && (
                            <a href={`tel:${member.phone}`} className="w-8 h-8 rounded-lg bg-danish-navy/5 flex items-center justify-center text-gray-600 hover:bg-danish-navy hover:text-white transition-all">
                              <Phone className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {(!filteredMembers || filteredMembers.length === 0) && (
              <div className="text-center py-20">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-sora font-semibold text-danish-navy mb-2">No Members Found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
