import { motion } from 'framer-motion';
import { Newspaper, Calendar, Users, BarChart3, Eye, ArrowUpRight } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Link } from 'react-router-dom';

function StatCard({ title, value, icon: Icon, color }: { title: string; value: string; icon: any; color: string }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <div className="text-2xl font-bold text-danish-navy">{value}</div>
      <div className="text-sm text-gray-500 mt-1">{title}</div>
    </div>
  );
}

export default function AdminDashboard() {
  const { data: newsData } = trpc.news.list.useQuery({ limit: 5 });
  const { data: eventsData } = trpc.events.list.useQuery({ limit: 5 });
  const { data: membersData } = trpc.members.list.useQuery({ limit: 5 });

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-danish-navy">Dashboard</h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Articles" value={String(newsData?.total || 0)} icon={Newspaper} color="bg-danish-red" />
        <StatCard title="Total Events" value={String(eventsData?.total || 0)} icon={Calendar} color="bg-danish-navy" />
        <StatCard title="Members" value={String((membersData as any)?.items?.length || 0)} icon={Users} color="bg-warm-gold" />
        <StatCard title="Page Views" value="12.4K" icon={BarChart3} color="bg-emerald-500" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-danish-navy">Recent Articles</h3>
            <Link to="/admin/news" className="text-sm text-warm-gold hover:text-danish-navy transition-colors flex items-center gap-1">
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {newsData?.items?.map((article: any) => (
              <div key={article.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-danish-navy/5 flex items-center justify-center shrink-0">
                  <Newspaper className="w-5 h-5 text-danish-navy" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-danish-navy text-sm truncate">{article.title}</p>
                  <p className="text-gray-400 text-xs">{article.category} &middot; {new Date(article.publishedAt || '').toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-1 text-gray-400 text-xs">
                  <Eye className="w-3 h-3" /> {article.viewCount}
                </div>
              </div>
            ))}
            {(!newsData?.items || newsData.items.length === 0) && (
              <p className="text-gray-400 text-sm text-center py-4">No articles yet</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-danish-navy">Upcoming Events</h3>
            <Link to="/admin/events" className="text-sm text-warm-gold hover:text-danish-navy transition-colors flex items-center gap-1">
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {eventsData?.items?.map((event: any) => (
              <div key={event.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-danish-red/10 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-danish-red" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-danish-navy text-sm truncate">{event.title}</p>
                  <p className="text-gray-400 text-xs">{event.eventType} &middot; {new Date(event.startDate).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
            {(!eventsData?.items || eventsData.items.length === 0) && (
              <p className="text-gray-400 text-sm text-center py-4">No events yet</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
