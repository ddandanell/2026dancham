import { useState } from 'react';
import { Calendar, MapPin, Clock, Search, Tag } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import SEO from '@/components/SEO';
import { FadeIn } from '@/components/AnimatedSection';

const categories = ['All', 'Networking', 'Business Forum', 'Workshop', 'Gala', 'Webinar', 'Trade Mission'];

type EventTab = 'all' | 'upcoming' | 'past';

function EventCard({ event, index }: { event: any; index: number }) {
  const date = new Date(event.startDate || event.date);
  const isUpcoming = date >= new Date();

  return (
    <FadeIn delay={index * 0.08}>
      <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-danish-navy/5 transition-all duration-500 h-full flex flex-col card-lift">
        <div className="relative h-56 overflow-hidden">
          <img
            src={event.featuredImage || '/images/event-default.webp'}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5">
            <span className="text-danish-navy text-xs font-semibold">{event.eventType || 'Event'}</span>
          </div>
          <div className="absolute top-4 right-4 bg-danish-navy rounded-xl px-4 py-2 text-center">
            <div className="text-white font-bold text-lg leading-none">{date.getDate()}</div>
            <div className="text-white/70 text-[10px] uppercase tracking-wider">
              {date.toLocaleDateString('en-US', { month: 'short' })}
            </div>
          </div>
          {!isUpcoming && (
            <div className="absolute bottom-4 left-4 bg-gray-900/70 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
              Past Event
            </div>
          )}
        </div>

        <div className="p-6 flex-grow flex flex-col">
          <h3 className="text-xl font-sora font-semibold text-danish-navy mb-3 group-hover:text-warm-gold transition-colors line-clamp-2">
            {event.title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-4 flex-grow">
            {event.shortDescription || event.description?.replace(/<[^>]*>/g, '')}
          </p>

          <div className="flex flex-col gap-2 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-warm-gold" />
              <span>{date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            {event.venue && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-warm-gold" />
                <span className="truncate">{event.venue}</span>
              </div>
            )}
            {event.tags && (
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-warm-gold" />
                <span className="truncate text-xs">{event.tags}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

export default function Events() {
  const [activeTab, setActiveTab] = useState<EventTab>('all');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: eventsData, isLoading } = trpc.events.list.useQuery();
  const events = (eventsData as any)?.items || [];

  const now = new Date();

  const filteredEvents = events.filter((event: any) => {
    const date = new Date(event.startDate || event.date);
    const matchesTab = activeTab === 'all'
      ? true
      : activeTab === 'upcoming'
        ? date >= now
        : date < now;
    const matchesCategory = activeCategory === 'All' || event.eventType === activeCategory;
    const matchesSearch = !searchQuery ||
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesCategory && matchesSearch;
  });

  const upcomingCount = events.filter((e: any) => new Date(e.startDate || e.date) >= now).length;
  const pastCount = events.filter((e: any) => new Date(e.startDate || e.date) < now).length;

  const tabs: { key: EventTab; label: string; count: number }[] = [
    { key: 'all', label: 'All Events', count: events.length },
    { key: 'upcoming', label: 'Upcoming', count: upcomingCount },
    { key: 'past', label: 'Past Events', count: pastCount },
  ];

  return (
    <>
      <SEO
        title="Events"
        description="DanCham events — networking, business forums, workshops, and trade missions connecting Danish and Indonesian business communities."
        keywords="DanCham events, Danish business events Jakarta, networking Indonesia, trade mission, business forum"
        canonical="/events"
      />
      <div className="overflow-hidden">
        {/* ===== HERO ===== */}
        <section className="relative min-h-[50vh] flex items-center bg-gradient-hero overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/event-default.webp')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/90 to-danish-navy/70" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
            <FadeIn>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-px bg-warm-gold" />
                <span className="text-warm-gold text-sm font-medium tracking-[0.2em] uppercase">Events</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-bold text-white leading-tight max-w-4xl mb-6">
                Events & <span className="text-gradient-gold">Networking</span>
              </h1>
              <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
                Discover networking opportunities, business forums, and exclusive member events
                that connect Danish and Indonesian business communities.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ===== FILTERS ===== */}
        <section className="bg-white border-b border-gray-100 sticky top-20 lg:top-24 z-30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
            {/* Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    activeTab === tab.key
                      ? 'bg-danish-navy text-white shadow-lg shadow-danish-navy/20'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {tab.label}
                  <span className={`ml-2 text-xs ${activeTab === tab.key ? 'text-warm-gold' : 'text-gray-400'}`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all"
                />
              </div>

              {/* Category Filter */}
              <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                      activeCategory === cat
                        ? 'bg-danish-navy text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== EVENTS GRID ===== */}
        <section className="bg-off-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="rounded-2xl bg-white h-[420px] animate-pulse" />
                ))}
              </div>
            ) : filteredEvents && filteredEvents.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredEvents.map((event: any, i: number) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-sora font-semibold text-danish-navy mb-2">No Events Found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
