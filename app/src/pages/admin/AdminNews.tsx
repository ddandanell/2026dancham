import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, Search, Newspaper } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import ImageUpload from '@/components/ImageUpload';
import CustomFieldBuilder from '@/components/CustomFieldBuilder';
import type { CustomField } from '@/components/CustomFieldBuilder';

export default function AdminNews() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    title: '', slug: '', excerpt: '', content: '', featuredImage: '',
    category: '', author: '', authorImage: '', tags: '',
    publishedAt: '', isPublished: false, metaTitle: '', metaDescription: '',
  });
  const [customFields, setCustomFields] = useState<Record<string, string>>({});
  const [customSchema, setCustomSchema] = useState<CustomField[]>([]);

  const { data, refetch } = trpc.news.list.useQuery({ limit: 100 });
  const createMutation = trpc.news.create.useMutation({ onSuccess: () => { refetch(); setShowForm(false); resetForm(); toast.success('Article created'); } });
  const updateMutation = trpc.news.update.useMutation({ onSuccess: () => { refetch(); setEditing(null); resetForm(); toast.success('Article updated'); } });
  const deleteMutation = trpc.news.delete.useMutation({ onSuccess: () => { refetch(); toast.success('Article deleted'); } });

  const items = (data as any)?.items || [];
  const filtered = items.filter((a: any) => a.title.toLowerCase().includes(search.toLowerCase()));

  const resetForm = () => {
    setForm({ title: '', slug: '', excerpt: '', content: '', featuredImage: '', category: '', author: '', authorImage: '', tags: '', publishedAt: '', isPublished: false, metaTitle: '', metaDescription: '' });
    setCustomFields({});
    setCustomSchema([]);
  };

  const handleEdit = (article: any) => {
    setEditing(article);
    setForm({
      title: article.title, slug: article.slug, excerpt: article.excerpt || '', content: article.content,
      featuredImage: article.featuredImage || '', category: article.category || '', author: article.author || '',
      authorImage: article.authorImage || '', tags: article.tags || '',
      publishedAt: article.publishedAt ? new Date(article.publishedAt).toISOString().split('T')[0] : '',
      isPublished: article.isPublished,
      metaTitle: article.metaTitle || '', metaDescription: article.metaDescription || '',
    });
    setCustomFields(article.customFields || {});
    setCustomSchema([]);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, publishedAt: form.publishedAt || undefined, customFields: Object.keys(customFields).length > 0 ? customFields : undefined };
    if (editing) {
      updateMutation.mutate({ id: editing.id, ...payload });
    } else {
      createMutation.mutate(payload as any);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-danish-navy">News & Insights</h1>
        <Button onClick={() => { setShowForm(true); setEditing(null); resetForm(); }} className="bg-danish-navy hover:bg-danish-navy/90">
          <Plus className="w-4 h-4 mr-2" /> New Article
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-danish-navy">{editing ? 'Edit Article' : 'New Article'}</h3>
                <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder="Title *" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
                  <Input placeholder="Slug (URL-friendly) *" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} required />
                </div>
                <textarea placeholder="Excerpt" value={form.excerpt} onChange={e => setForm({ ...form, excerpt: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[60px]" />
                <textarea placeholder="Content * (HTML supported)" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[150px]" required />
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <ImageUpload value={form.featuredImage} onChange={(url) => setForm({ ...form, featuredImage: url })} />
                    <Input placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
                    <Input placeholder="Author Name" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} />
                  </div>
                  <div className="space-y-4">
                    <Input placeholder="Author Image URL" value={form.authorImage} onChange={e => setForm({ ...form, authorImage: e.target.value })} />
                    <Input placeholder="Tags (comma separated)" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} />
                    <Input type="date" placeholder="Published Date" value={form.publishedAt} onChange={e => setForm({ ...form, publishedAt: e.target.value })} />
                    <Input placeholder="Meta Title (SEO)" value={form.metaTitle} onChange={e => setForm({ ...form, metaTitle: e.target.value })} />
                    <textarea placeholder="Meta Description (SEO)" value={form.metaDescription} onChange={e => setForm({ ...form, metaDescription: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[60px]" />
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" checked={form.isPublished} onChange={e => setForm({ ...form, isPublished: e.target.checked })} />
                      Published
                    </label>
                  </div>
                </div>

                <CustomFieldBuilder
                  fields={customFields}
                  schema={customSchema}
                  onChangeFields={setCustomFields}
                  onChangeSchema={setCustomSchema}
                />

                <Button type="submit" className="bg-danish-navy hover:bg-danish-navy/90" disabled={createMutation.isPending || updateMutation.isPending}>
                  <Save className="w-4 h-4 mr-2" /> {editing ? 'Update' : 'Create'}
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Title</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Category</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Author</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Views</th>
              <th className="text-right px-4 py-3 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((article: any) => (
              <tr key={article.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {article.featuredImage && <img src={article.featuredImage} alt="" className="w-10 h-10 rounded-lg object-cover" />}
                    <div>
                      <span className="font-medium text-danish-navy">{article.title}</span>
                      {article.customFields && Object.keys(article.customFields).length > 0 && (
                        <span className="ml-2 text-gray-400 text-xs">{Object.keys(article.customFields).length} custom fields</span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-500">{article.category || '-'}</td>
                <td className="px-4 py-3 text-gray-500">{article.author || '-'}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${article.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                    {article.isPublished ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500">{article.viewCount}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => handleEdit(article)} className="p-1.5 hover:bg-warm-gold/10 text-warm-gold rounded-lg transition-colors"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => { if (confirm('Delete this article?')) deleteMutation.mutate({ id: article.id }); }} className="p-1.5 hover:bg-danish-red/10 text-danish-red rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Newspaper className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No articles found</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
