import { useState } from 'react';
import { Calendar, ArrowRight, Search, Clock, Tag, Eye } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import SEO from '@/components/SEO';
import { FadeIn } from '@/components/AnimatedSection';

const categories = ['All', 'Events', 'Policy', 'Business', 'Culture', 'Innovation', 'Trade'];

export default function News() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: newsData, isLoading } = trpc.news.list.useQuery();
  const news = (newsData as any)?.items || [];

  const filteredNews = news.filter((item: any) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredNews = filteredNews?.[0];
  const remainingNews = filteredNews?.slice(1);

  return (
    <>
      <SEO
        title="News & Insights"
        description="Latest news and insights from DanCham — business updates, policy changes, and stories from the Danish-Indonesian business community."
        keywords="DanCham news, Danish Indonesia business news, trade news Indonesia, Nordic business news"
        canonical="/news"
      />
      <div className="overflow-hidden">
        {/* ===== HERO ===== */}
        <section className="relative min-h-[50vh] flex items-center bg-gradient-hero overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/news-default.webp')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/90 to-danish-navy/70" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
            <FadeIn>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-px bg-warm-gold" />
                <span className="text-warm-gold text-sm font-medium tracking-[0.2em] uppercase">News & Insights</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-bold text-white leading-tight max-w-4xl mb-6">
                Latest <span className="text-gradient-gold">Updates</span>
              </h1>
              <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
                Stay informed with the latest news, insights, and developments from the Danish-Indonesian business community.
              </p>
            </FadeIn>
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
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-sm transition-all"
                />
              </div>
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

        {/* ===== FEATURED ARTICLE ===== */}
        {featuredNews && (
          <section className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <FadeIn>
                <div className="group block">
                  <div className="grid lg:grid-cols-2 gap-0 items-center bg-off-white rounded-3xl overflow-hidden border border-gray-100 hover:border-warm-gold/30 transition-all duration-500">
                    <div className="relative h-72 lg:h-[500px] overflow-hidden">
                      <img
                        src={featuredNews.featuredImage || '/images/news-default.webp'}
                        alt={featuredNews.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/30 to-transparent lg:hidden" />
                    </div>
                    <div className="p-8 lg:p-12">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-danish-navy text-white text-xs font-semibold">
                          {featuredNews.category}
                        </span>
                        <span className="flex items-center gap-1 text-gray-600 text-sm">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(featuredNews.createdAt || featuredNews.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                      <h2 className="text-2xl lg:text-4xl font-sora font-bold text-danish-navy mb-4 group-hover:text-warm-gold transition-colors leading-tight">
                        {featuredNews.title}
                      </h2>
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {featuredNews.excerpt}
                      </p>
                      <div className="flex items-center gap-4 mb-6">
                        {featuredNews.author && (
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-danish-navy/10 flex items-center justify-center text-danish-navy text-sm font-bold">
                              {featuredNews.author[0]}
                            </div>
                            <span className="text-sm text-gray-600">{featuredNews.author}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1 text-gray-400 text-sm">
                          <Eye className="w-3.5 h-3.5" />
                          <span>{featuredNews.viewCount || 0} views</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-2 text-danish-navy font-semibold group-hover:text-warm-gold transition-colors">
                        Read Article
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </section>
        )}

        {/* ===== ARTICLES GRID ===== */}
        <section className="bg-off-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="rounded-2xl bg-white h-[420px] animate-pulse" />
                ))}
              </div>
            ) : remainingNews && remainingNews.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {remainingNews.map((item: any, i: number) => (
                  <FadeIn key={item.id} delay={i * 0.08}>
                    <div className="group block">
                      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-danish-navy/5 transition-all duration-500 h-full flex flex-col card-lift">
                        <div className="relative h-52 overflow-hidden">
                          <img
                            src={item.featuredImage || '/images/news-default.webp'}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute top-4 left-4 bg-danish-navy rounded-lg px-3 py-1.5">
                            <span className="text-white text-xs font-semibold">{item.category}</span>
                          </div>
                        </div>
                        <div className="p-6 flex-grow flex flex-col">
                          <div className="flex items-center gap-3 text-gray-400 text-sm mb-3">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{new Date(item.createdAt || item.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                            <Clock className="w-3.5 h-3.5 ml-2" />
                            <span>5 min read</span>
                          </div>
                          <h3 className="text-lg font-sora font-semibold text-danish-navy mb-3 group-hover:text-warm-gold transition-colors line-clamp-2 flex-grow">
                            {item.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                            {item.excerpt}
                          </p>
                          {item.author && (
                            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                              <div className="w-6 h-6 rounded-full bg-danish-navy/10 flex items-center justify-center text-danish-navy text-xs font-bold">
                                {item.author[0]}
                              </div>
                              <span className="text-xs text-gray-600">{item.author}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <Tag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-sora font-semibold text-danish-navy mb-2">No Articles Found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
