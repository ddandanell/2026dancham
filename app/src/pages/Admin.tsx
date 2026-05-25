import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import {
  LayoutDashboard, Newspaper, Calendar, Users, Settings, LogOut, Plus, Pencil, Trash2,
  BarChart3, Eye, X, Save
} from 'lucide-react';
import { trpc } from '../lib/trpc';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';


function StatCard({ title, value, icon: Icon, color }: { title: string; value: string; icon: any; color: string }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-blue text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-danish-navy font-sora mt-1">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem('dancham_token'));
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });

  const { data: userData } = trpc.auth.me.useQuery(undefined, { enabled: !!token, retry: false });
  const loginMutation = trpc.auth.login.useMutation({
    onSuccess: (data) => {
      localStorage.setItem('dancham_token', data.token);
      setToken(data.token);
      toast.success('Welcome back, ' + data.user.name);
    },
    onError: (err) => toast.error(err.message),
  });

  useEffect(() => {
    if (token && !userData) {
      // token might be invalid
    }
  }, [token, userData]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(loginForm);
  };

  const handleLogout = () => {
    localStorage.removeItem('dancham_token');
    setToken(null);
    toast.success('Logged out');
  };

  if (!token || !userData) {
    return (
      <>
        <SEO title="Admin" noindex />
        <div className="min-h-[100dvh] bg-gradient-hero flex items-center justify-center px-6">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-warm-gold rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-danish-red rounded-full blur-3xl" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 bg-white rounded-2xl p-8 md:p-12 shadow-2xl w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-warm-gold to-yellow-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-white font-bold text-2xl font-sora">D</span>
            </div>
            <h1 className="text-2xl font-bold text-danish-navy font-playfair">Admin Login</h1>
            <p className="text-slate-blue mt-2">DanCham Indonesia Management Panel</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-near-black mb-1 block">Email</label>
              <Input type="email" value={loginForm.email} onChange={e => setLoginForm({ ...loginForm, email: e.target.value })} placeholder="admin@dancham.id" required />
            </div>
            <div>
              <label className="text-sm font-medium text-near-black mb-1 block">Password</label>
              <Input type="password" value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} placeholder="••••••" required />
            </div>
            <Button type="submit" className="w-full bg-danish-red hover:bg-red-700 text-white py-6 font-semibold" disabled={loginMutation.isPending}>
              {loginMutation.isPending ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
          <p className="text-center text-slate-blue text-sm mt-6">
            Default: admin@dancham.id / admin123
          </p>
          <Link to="/" className="block text-center text-danish-red text-sm mt-4 hover:underline">
            &larr; Back to Website
          </Link>
        </motion.div>
      </div>
      </>
    );
  }

  return (
    <>
      <SEO title="Admin Dashboard" noindex />
      <div className="min-h-[100dvh] bg-warm-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-danish-navy text-white shrink-0 hidden lg:flex flex-col">
        <div className="p-6 border-b border-white/10">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/dancham-logo.png"
              alt="DanCham Indonesia"
              className="h-12 w-auto brightness-0 invert"
            />
            <div>
              <div className="text-white/40 text-[10px] uppercase tracking-widest">Admin</div>
            </div>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'news', label: 'News', icon: Newspaper },
            { id: 'events', label: 'Events', icon: Calendar },
            { id: 'members', label: 'Members', icon: Users },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 rounded-full bg-warm-gold/20 flex items-center justify-center">
              <span className="text-warm-gold font-bold">{userData.name[0]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{userData.name}</div>
              <div className="text-white/40 text-xs capitalize">{userData.role}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 mt-2 text-white/60 hover:text-white hover:bg-white/5 rounded-xl text-sm transition-all"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-danish-navy font-playfair capitalize">{activeTab}</h1>
            <div className="flex items-center gap-4 lg:hidden">
              <button onClick={handleLogout} className="text-slate-blue hover:text-danish-red">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && <DashboardTab key="dashboard" />}
            {activeTab === 'news' && <NewsAdminTab key="news" />}
            {activeTab === 'events' && <EventsAdminTab key="events" />}
            {activeTab === 'members' && <MembersAdminTab key="members" />}
            {activeTab === 'settings' && <SettingsAdminTab key="settings" />}
          </AnimatePresence>
        </div>
      </main>
    </div>
    </>
  );
}

function DashboardTab() {
  const { data: newsData } = trpc.news.list.useQuery({ limit: 5 });
  const { data: eventsData } = trpc.events.list.useQuery({ limit: 5 });
  const { data: membersData } = trpc.members.list.useQuery({ limit: 5 });

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Articles" value={String(newsData?.total || 0)} icon={Newspaper} color="bg-danish-red" />
        <StatCard title="Total Events" value={String(eventsData?.total || 0)} icon={Calendar} color="bg-danish-navy" />
        <StatCard title="Members" value={String(membersData?.total || 0)} icon={Users} color="bg-warm-gold" />
        <StatCard title="Page Views" value="12.4K" icon={BarChart3} color="bg-slate-blue" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h3 className="font-bold text-danish-navy mb-4">Recent Articles</h3>
          <div className="space-y-3">
            {newsData?.items?.map((article) => (
              <div key={article.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-warm-white transition-colors">
                <div className="w-10 h-10 rounded-lg bg-danish-navy/5 flex items-center justify-center shrink-0">
                  <Newspaper className="w-5 h-5 text-danish-navy" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-danish-navy text-sm truncate">{article.title}</p>
                  <p className="text-slate-blue text-xs">{article.category} &middot; {new Date(article.publishedAt || '').toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-1 text-slate-blue text-xs">
                  <Eye className="w-3 h-3" /> {article.viewCount}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-card">
          <h3 className="font-bold text-danish-navy mb-4">Upcoming Events</h3>
          <div className="space-y-3">
            {eventsData?.items?.map((event) => (
              <div key={event.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-warm-white transition-colors">
                <div className="w-10 h-10 rounded-lg bg-danish-red/10 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-danish-red" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-danish-navy text-sm truncate">{event.title}</p>
                  <p className="text-slate-blue text-xs">{event.eventType} &middot; {new Date(event.startDate).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function NewsAdminTab() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ title: '', slug: '', excerpt: '', content: '', category: '', author: '', featuredImage: '', isPublished: false });
  const { data, refetch } = trpc.news.list.useQuery({ limit: 100 });
  const create = trpc.news.create.useMutation({ onSuccess: () => { refetch(); setShowForm(false); toast.success('Article created'); } });
  const update = trpc.news.update.useMutation({ onSuccess: () => { refetch(); setEditing(null); toast.success('Article updated'); } });
  const del = trpc.news.delete.useMutation({ onSuccess: () => { refetch(); toast.success('Article deleted'); } });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      update.mutate({ id: editing.id, ...form } as any);
    } else {
      create.mutate({ ...form, slug: form.slug || form.title.toLowerCase().replace(/\s+/g, '-') });
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <Button onClick={() => { setEditing(null); setForm({ title: '', slug: '', excerpt: '', content: '', category: '', author: '', featuredImage: '', isPublished: false }); setShowForm(true); }} className="bg-danish-red hover:bg-red-700">
          <Plus className="w-4 h-4 mr-2" /> New Article
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-card mb-6">
          <h3 className="font-bold text-danish-navy mb-4">{editing ? 'Edit Article' : 'New Article'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              <Input placeholder="Slug" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
              <Input placeholder="Author" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} />
            </div>
            <Input placeholder="Featured Image URL" value={form.featuredImage} onChange={e => setForm({ ...form, featuredImage: e.target.value })} />
            <textarea placeholder="Excerpt" value={form.excerpt} onChange={e => setForm({ ...form, excerpt: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[80px]" />
            <textarea placeholder="Content (HTML)" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[200px]" />
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={form.isPublished} onChange={e => setForm({ ...form, isPublished: e.target.checked })} id="published" />
              <label htmlFor="published" className="text-sm">Published</label>
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="bg-danish-navy hover:bg-danish-navy/90"><Save className="w-4 h-4 mr-2" /> Save</Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}><X className="w-4 h-4 mr-2" /> Cancel</Button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <table className="w-full">
          <thead className="bg-warm-white border-b border-light-gray">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Title</th>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Category</th>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Status</th>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Views</th>
              <th className="text-right px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-gray">
            {data?.items?.map((article) => (
              <tr key={article.id} className="hover:bg-warm-white/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-danish-navy text-sm">{article.title}</div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-blue">{article.category}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${article.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-blue/10 text-slate-blue'}`}>
                    {article.isPublished ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-blue">{article.viewCount}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => { setEditing(article); setForm({ title: article.title, slug: article.slug, excerpt: article.excerpt || '', content: article.content, category: article.category || '', author: article.author || '', featuredImage: article.featuredImage || '', isPublished: article.isPublished || false }); setShowForm(true); }} className="w-8 h-8 rounded-lg bg-danish-navy/5 flex items-center justify-center text-danish-navy hover:bg-danish-navy hover:text-white transition-all">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => del.mutate({ id: article.id })} className="w-8 h-8 rounded-lg bg-danish-red/10 flex items-center justify-center text-danish-red hover:bg-danish-red hover:text-white transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function EventsAdminTab() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ title: '', slug: '', shortDescription: '', description: '', eventType: '', venue: '', startDate: '', price: '0', isPublished: false, isFeatured: false });
  const { data, refetch } = trpc.events.list.useQuery({ limit: 100 });
  const create = trpc.events.create.useMutation({ onSuccess: () => { refetch(); setShowForm(false); toast.success('Event created'); } });
  const update = trpc.events.update.useMutation({ onSuccess: () => { refetch(); setEditing(null); toast.success('Event updated'); } });
  const del = trpc.events.delete.useMutation({ onSuccess: () => { refetch(); toast.success('Event deleted'); } });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      update.mutate({ id: editing.id, ...form } as any);
    } else {
      create.mutate({ ...form, slug: form.slug || form.title.toLowerCase().replace(/\s+/g, '-') });
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <Button onClick={() => { setEditing(null); setForm({ title: '', slug: '', shortDescription: '', description: '', eventType: '', venue: '', startDate: '', price: '0', isPublished: false, isFeatured: false }); setShowForm(true); }} className="bg-danish-red hover:bg-red-700">
          <Plus className="w-4 h-4 mr-2" /> New Event
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-card mb-6">
          <h3 className="font-bold text-danish-navy mb-4">{editing ? 'Edit Event' : 'New Event'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              <Input placeholder="Slug" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Event Type" value={form.eventType} onChange={e => setForm({ ...form, eventType: e.target.value })} />
              <Input placeholder="Venue" value={form.venue} onChange={e => setForm({ ...form, venue: e.target.value })} />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input type="datetime-local" placeholder="Start Date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} />
              <Input placeholder="Price (IDR)" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
            </div>
            <Input placeholder="Short Description" value={form.shortDescription} onChange={e => setForm({ ...form, shortDescription: e.target.value })} />
            <textarea placeholder="Description (HTML)" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[120px]" />
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={form.isPublished} onChange={e => setForm({ ...form, isPublished: e.target.checked })} id="evt-published" />
                <label htmlFor="evt-published" className="text-sm">Published</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} id="evt-featured" />
                <label htmlFor="evt-featured" className="text-sm">Featured</label>
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="bg-danish-navy hover:bg-danish-navy/90"><Save className="w-4 h-4 mr-2" /> Save</Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}><X className="w-4 h-4 mr-2" /> Cancel</Button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <table className="w-full">
          <thead className="bg-warm-white border-b border-light-gray">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Title</th>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Type</th>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Date</th>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Status</th>
              <th className="text-right px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-gray">
            {data?.items?.map((event) => (
              <tr key={event.id} className="hover:bg-warm-white/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-danish-navy text-sm">{event.title}</div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-blue">{event.eventType}</td>
                <td className="px-6 py-4 text-sm text-slate-blue">{new Date(event.startDate).toLocaleDateString()}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${event.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-blue/10 text-slate-blue'}`}>
                      {event.isPublished ? 'Published' : 'Draft'}
                    </span>
                    {event.isFeatured && <span className="px-2 py-1 rounded text-xs font-bold bg-warm-gold/10 text-warm-gold">Featured</span>}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => { setEditing(event); setForm({ title: event.title, slug: event.slug, shortDescription: event.shortDescription || '', description: event.description, eventType: event.eventType || '', venue: event.venue || '', startDate: event.startDate ? new Date(event.startDate).toISOString().slice(0, 16) : '', price: event.price || '0', isPublished: event.isPublished || false, isFeatured: event.isFeatured || false }); setShowForm(true); }} className="w-8 h-8 rounded-lg bg-danish-navy/5 flex items-center justify-center text-danish-navy hover:bg-danish-navy hover:text-white transition-all">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => del.mutate({ id: event.id })} className="w-8 h-8 rounded-lg bg-danish-red/10 flex items-center justify-center text-danish-red hover:bg-danish-red hover:text-white transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function MembersAdminTab() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ companyName: '', slug: '', description: '', website: '', email: '', phone: '', industry: '', tier: 'bronze', isActive: true, isFeatured: false });
  const { data, refetch } = trpc.members.list.useQuery({ limit: 100 });
  const create = trpc.members.create.useMutation({ onSuccess: () => { refetch(); setShowForm(false); toast.success('Member created'); } });
  const update = trpc.members.update.useMutation({ onSuccess: () => { refetch(); setEditing(null); toast.success('Member updated'); } });
  const del = trpc.members.delete.useMutation({ onSuccess: () => { refetch(); toast.success('Member deleted'); } });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      update.mutate({ id: editing.id, ...form } as any);
    } else {
      create.mutate({ ...form, slug: form.slug || form.companyName.toLowerCase().replace(/\s+/g, '-') } as any);
    }
  };



  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <Button onClick={() => { setEditing(null); setForm({ companyName: '', slug: '', description: '', website: '', email: '', phone: '', industry: '', tier: 'bronze', isActive: true, isFeatured: false }); setShowForm(true); }} className="bg-danish-red hover:bg-red-700">
          <Plus className="w-4 h-4 mr-2" /> New Member
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-card mb-6">
          <h3 className="font-bold text-danish-navy mb-4">{editing ? 'Edit Member' : 'New Member'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Company Name" value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} required />
              <Input placeholder="Slug" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Industry" value={form.industry} onChange={e => setForm({ ...form, industry: e.target.value })} />
              <select value={form.tier} onChange={e => setForm({ ...form, tier: e.target.value as any })} className="w-full px-3 py-2 border rounded-lg text-sm">
                <option value="platinum">Platinum</option>
                <option value="gold">Gold</option>
                <option value="silver">Silver</option>
                <option value="bronze">Bronze</option>
                <option value="startup">Startup</option>
              </select>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Website" value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} />
              <Input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <Input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[100px]" />
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} id="mem-active" />
                <label htmlFor="mem-active" className="text-sm">Active</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} id="mem-featured" />
                <label htmlFor="mem-featured" className="text-sm">Featured</label>
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="bg-danish-navy hover:bg-danish-navy/90"><Save className="w-4 h-4 mr-2" /> Save</Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}><X className="w-4 h-4 mr-2" /> Cancel</Button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <table className="w-full">
          <thead className="bg-warm-white border-b border-light-gray">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Company</th>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Tier</th>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Industry</th>
              <th className="text-left px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Status</th>
              <th className="text-right px-6 py-3 text-xs font-bold text-slate-blue uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-gray">
            {data?.items?.map((member) => (
              <tr key={member.id} className="hover:bg-warm-white/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-danish-navy text-sm">{member.companyName}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold capitalize ${
                    member.tier === 'platinum' ? 'bg-slate-100 text-slate-700' :
                    member.tier === 'gold' ? 'bg-yellow-100 text-yellow-700' :
                    member.tier === 'silver' ? 'bg-gray-100 text-gray-700' :
                    member.tier === 'startup' ? 'bg-emerald-100 text-emerald-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {member.tier}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-blue">{member.industry}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${member.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-blue/10 text-slate-blue'}`}>
                    {member.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => { setEditing(member); setForm({ companyName: member.companyName, slug: member.slug, description: member.description || '', website: member.website || '', email: member.email || '', phone: member.phone || '', industry: member.industry || '', tier: member.tier || 'bronze', isActive: member.isActive || false, isFeatured: member.isFeatured || false }); setShowForm(true); }} className="w-8 h-8 rounded-lg bg-danish-navy/5 flex items-center justify-center text-danish-navy hover:bg-danish-navy hover:text-white transition-all">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => del.mutate({ id: member.id })} className="w-8 h-8 rounded-lg bg-danish-red/10 flex items-center justify-center text-danish-red hover:bg-danish-red hover:text-white transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function SettingsAdminTab() {
  const { data: settings } = trpc.settings.get.useQuery();
  const [form, setForm] = useState({
    companyName: settings?.companyName || '',
    email: settings?.email || '',
    phone: settings?.phone || '',
    address: settings?.address || '',
    facebookUrl: settings?.facebookUrl || '',
    linkedinUrl: settings?.linkedinUrl || '',
    instagramUrl: settings?.instagramUrl || '',
    youtubeUrl: settings?.youtubeUrl || '',
  });

  useState(() => {
    if (settings) {
      setForm({
        companyName: settings.companyName || '',
        email: settings.email || '',
        phone: settings.phone || '',
        address: settings.address || '',
        facebookUrl: settings.facebookUrl || '',
        linkedinUrl: settings.linkedinUrl || '',
        instagramUrl: settings.instagramUrl || '',
        youtubeUrl: settings.youtubeUrl || '',
      });
    }
  });

  const update = trpc.settings.update.useMutation({
    onSuccess: () => toast.success('Settings saved'),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    update.mutate(form);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div className="bg-white rounded-xl p-6 shadow-card max-w-2xl">
        <h3 className="font-bold text-danish-navy mb-6">Global Settings</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input placeholder="Company Name" value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} />
          <div className="grid md:grid-cols-2 gap-4">
            <Input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            <Input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
          <textarea placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[80px]" />
          <div className="grid md:grid-cols-2 gap-4">
            <Input placeholder="Facebook URL" value={form.facebookUrl} onChange={e => setForm({ ...form, facebookUrl: e.target.value })} />
            <Input placeholder="LinkedIn URL" value={form.linkedinUrl} onChange={e => setForm({ ...form, linkedinUrl: e.target.value })} />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <Input placeholder="Instagram URL" value={form.instagramUrl} onChange={e => setForm({ ...form, instagramUrl: e.target.value })} />
            <Input placeholder="YouTube URL" value={form.youtubeUrl} onChange={e => setForm({ ...form, youtubeUrl: e.target.value })} />
          </div>
          <Button type="submit" className="bg-danish-navy hover:bg-danish-navy/90"><Save className="w-4 h-4 mr-2" /> Save Settings</Button>
        </form>
      </div>
    </motion.div>
  );
}
