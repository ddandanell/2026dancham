import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, Search, Calendar } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import ImageUpload from '@/components/ImageUpload';
import GalleryManager from '@/components/GalleryManager';
import CustomFieldBuilder from '@/components/CustomFieldBuilder';
import type { CustomField } from '@/components/CustomFieldBuilder';

export default function AdminEvents() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    title: '', slug: '', description: '', shortDescription: '', featuredImage: '',
    eventType: '', venue: '', address: '', startDate: '', endDate: '',
    registrationDeadline: '', maxAttendees: '', price: '', currency: 'IDR',
    isPublished: false, isFeatured: false, agenda: '', speakers: '', tags: '',
  });
  const [gallery, setGallery] = useState<string[]>([]);
  const [customFields, setCustomFields] = useState<Record<string, string>>({});
  const [customSchema, setCustomSchema] = useState<CustomField[]>([]);

  const { data, refetch } = trpc.events.list.useQuery({ limit: 100 });
  const createMutation = trpc.events.create.useMutation({ onSuccess: () => { refetch(); setShowForm(false); resetForm(); toast.success('Event created'); } });
  const updateMutation = trpc.events.update.useMutation({ onSuccess: () => { refetch(); setEditing(null); resetForm(); toast.success('Event updated'); } });
  const deleteMutation = trpc.events.delete.useMutation({ onSuccess: () => { refetch(); toast.success('Event deleted'); } });

  const items = (data as any)?.items || [];
  const filtered = items.filter((e: any) => e.title.toLowerCase().includes(search.toLowerCase()));

  const resetForm = () => {
    setForm({ title: '', slug: '', description: '', shortDescription: '', featuredImage: '', eventType: '', venue: '', address: '', startDate: '', endDate: '', registrationDeadline: '', maxAttendees: '', price: '', currency: 'IDR', isPublished: false, isFeatured: false, agenda: '', speakers: '', tags: '' });
    setGallery([]);
    setCustomFields({});
    setCustomSchema([]);
  };

  const handleEdit = (event: any) => {
    setEditing(event);
    setForm({
      title: event.title, slug: event.slug, description: event.description, shortDescription: event.shortDescription || '',
      featuredImage: event.featuredImage || '', eventType: event.eventType || '', venue: event.venue || '', address: event.address || '',
      startDate: event.startDate ? new Date(event.startDate).toISOString().slice(0, 16) : '',
      endDate: event.endDate ? new Date(event.endDate).toISOString().slice(0, 16) : '',
      registrationDeadline: event.registrationDeadline ? new Date(event.registrationDeadline).toISOString().slice(0, 16) : '',
      maxAttendees: event.maxAttendees ? String(event.maxAttendees) : '',
      price: event.price || '', currency: event.currency || 'IDR',
      isPublished: event.isPublished, isFeatured: event.isFeatured,
      agenda: event.agenda || '', speakers: event.speakers || '', tags: event.tags || '',
    });
    setGallery(event.gallery || []);
    setCustomFields(event.customFields || {});
    setCustomSchema([]);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      maxAttendees: form.maxAttendees ? Number(form.maxAttendees) : undefined,
      gallery: gallery.filter(Boolean),
      customFields: Object.keys(customFields).length > 0 ? customFields : undefined,
    };
    if (editing) {
      updateMutation.mutate({ id: editing.id, ...payload });
    } else {
      createMutation.mutate(payload as any);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-danish-navy">Events</h1>
        <Button onClick={() => { setShowForm(true); setEditing(null); resetForm(); }} className="bg-danish-navy hover:bg-danish-navy/90">
          <Plus className="w-4 h-4 mr-2" /> New Event
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search events..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-danish-navy">{editing ? 'Edit Event' : 'New Event'}</h3>
                <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder="Title *" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
                  <Input placeholder="Slug *" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} required />
                </div>
                <textarea placeholder="Short Description" value={form.shortDescription} onChange={e => setForm({ ...form, shortDescription: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[60px]" />
                <textarea placeholder="Full Description * (HTML supported)" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[120px]" required />

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <ImageUpload value={form.featuredImage} onChange={(url) => setForm({ ...form, featuredImage: url })} />
                    <GalleryManager images={gallery} onChange={setGallery} />
                  </div>
                  <div className="space-y-4">
                    <Input placeholder="Event Type" value={form.eventType} onChange={e => setForm({ ...form, eventType: e.target.value })} />
                    <Input placeholder="Venue" value={form.venue} onChange={e => setForm({ ...form, venue: e.target.value })} />
                    <Input placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
                    <div className="grid grid-cols-2 gap-2">
                      <Input type="datetime-local" placeholder="Start Date *" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} required />
                      <Input type="datetime-local" placeholder="End Date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />
                    </div>
                    <Input type="datetime-local" placeholder="Registration Deadline" value={form.registrationDeadline} onChange={e => setForm({ ...form, registrationDeadline: e.target.value })} />
                    <div className="grid grid-cols-3 gap-2">
                      <Input placeholder="Max Attendees" value={form.maxAttendees} onChange={e => setForm({ ...form, maxAttendees: e.target.value })} />
                      <Input placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                      <Input placeholder="Currency" value={form.currency} onChange={e => setForm({ ...form, currency: e.target.value })} />
                    </div>
                    <Input placeholder="Speakers" value={form.speakers} onChange={e => setForm({ ...form, speakers: e.target.value })} />
                    <Input placeholder="Tags (comma separated)" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} />
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={form.isPublished} onChange={e => setForm({ ...form, isPublished: e.target.checked })} /> Published
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} /> Featured
                      </label>
                    </div>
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
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Event</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Type</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Date</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
              <th className="text-right px-4 py-3 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((event: any) => (
              <tr key={event.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {event.featuredImage && <img src={event.featuredImage} alt="" className="w-10 h-10 rounded-lg object-cover" />}
                    <div>
                      <span className="font-medium text-danish-navy">{event.title}</span>
                      {event.isFeatured && <span className="ml-2 px-1.5 py-0.5 bg-warm-gold/10 text-warm-gold text-[10px] rounded-full font-bold">FEATURED</span>}
                      {event.gallery?.length > 0 && <span className="ml-2 text-gray-400 text-xs">{event.gallery.length} photos</span>}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-500">{event.eventType || '-'}</td>
                <td className="px-4 py-3 text-gray-500">{event.startDate ? new Date(event.startDate).toLocaleDateString() : '-'}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${event.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                    {event.isPublished ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => handleEdit(event)} className="p-1.5 hover:bg-warm-gold/10 text-warm-gold rounded-lg transition-colors"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => { if (confirm('Delete this event?')) deleteMutation.mutate({ id: event.id }); }} className="p-1.5 hover:bg-danish-red/10 text-danish-red rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Calendar className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No events found</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
