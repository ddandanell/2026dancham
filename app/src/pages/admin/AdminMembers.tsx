import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, Search, Users } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const tiers = ['platinum', 'gold', 'silver', 'bronze', 'startup'];

export default function AdminMembers() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    companyName: '', contactName: '', email: '', phone: '', website: '',
    industry: '', country: '', city: '', address: '', tier: 'bronze',
    logo: '', isFeatured: false, isPublic: true,
  });

  const { data, refetch } = trpc.members.list.useQuery();
  const createMutation = trpc.members.create.useMutation({ onSuccess: () => { refetch(); setShowForm(false); resetForm(); toast.success('Member created'); } });
  const updateMutation = trpc.members.update.useMutation({ onSuccess: () => { refetch(); setEditing(null); resetForm(); toast.success('Member updated'); } });
  const deleteMutation = trpc.members.delete.useMutation({ onSuccess: () => { refetch(); toast.success('Member deleted'); } });

  const items = (data as any)?.items || [];
  const filtered = items.filter((m: any) => m.companyName.toLowerCase().includes(search.toLowerCase()));

  const resetForm = () => setForm({ companyName: '', contactName: '', email: '', phone: '', website: '', industry: '', country: '', city: '', address: '', tier: 'bronze', logo: '', isFeatured: false, isPublic: true });

  const handleEdit = (member: any) => {
    setEditing(member);
    setForm({
      companyName: member.companyName, contactName: member.contactName || '', email: member.email || '',
      phone: member.phone || '', website: member.website || '', industry: member.industry || '',
      country: member.country || '', city: member.city || '', address: member.address || '',
      tier: member.tier || 'bronze', logo: member.logo || '',
      isFeatured: member.isFeatured, isPublic: member.isPublic,
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateMutation.mutate({ id: editing.id, ...form, tier: form.tier as any });
    } else {
      createMutation.mutate({ ...form, slug: form.companyName.toLowerCase().replace(/\\s+/g, '-'), tier: form.tier as any } as any);
    }
  };

  const tierColors: Record<string, string> = {
    platinum: 'bg-slate-300 text-slate-800',
    gold: 'bg-yellow-400 text-yellow-900',
    silver: 'bg-gray-300 text-gray-800',
    bronze: 'bg-amber-600 text-white',
    startup: 'bg-emerald-400 text-emerald-900',
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-danish-navy">Members</h1>
        <Button onClick={() => { setShowForm(true); setEditing(null); resetForm(); }} className="bg-danish-navy hover:bg-danish-navy/90">
          <Plus className="w-4 h-4 mr-2" /> New Member
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search members..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-danish-navy">{editing ? 'Edit Member' : 'New Member'}</h3>
            <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Company Name" value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} required />
              <Input placeholder="Contact Name" value={form.contactName} onChange={e => setForm({ ...form, contactName: e.target.value })} />
              <Input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              <Input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              <Input placeholder="Website" value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} />
              <Input placeholder="Industry" value={form.industry} onChange={e => setForm({ ...form, industry: e.target.value })} />
              <Input placeholder="Country" value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} />
              <Input placeholder="City" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
              <select value={form.tier} onChange={e => setForm({ ...form, tier: e.target.value })} className="px-3 py-2 border rounded-lg text-sm">
                {tiers.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <Input placeholder="Logo URL" value={form.logo} onChange={e => setForm({ ...form, logo: e.target.value })} />
            </div>
            <textarea placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[60px]" />
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} /> Featured</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isPublic} onChange={e => setForm({ ...form, isPublic: e.target.checked })} /> Public</label>
            </div>
            <Button type="submit" className="bg-danish-navy hover:bg-danish-navy/90"><Save className="w-4 h-4 mr-2" /> {editing ? 'Update' : 'Create'}</Button>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100"><tr>
            <th className="text-left px-4 py-3 font-semibold text-gray-600">Company</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600">Tier</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600">Industry</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600">Contact</th>
            <th className="text-right px-4 py-3 font-semibold text-gray-600">Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map((m: any) => (
              <tr key={m.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 flex items-center gap-3">
                  {m.logo && <img src={m.logo} alt="" className="w-10 h-10 rounded-lg object-cover" />}
                  <span className="font-medium text-danish-navy">{m.companyName}</span>
                </td>
                <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-medium ${tierColors[m.tier] || 'bg-gray-100'}`}>{m.tier}</span></td>
                <td className="px-4 py-3 text-gray-500">{m.industry || '-'}</td>
                <td className="px-4 py-3 text-gray-500">{m.contactName || '-'}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => handleEdit(m)} className="p-1.5 hover:bg-warm-gold/10 text-warm-gold rounded-lg"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => { if (confirm('Delete?')) deleteMutation.mutate({ id: m.id }); }} className="p-1.5 hover:bg-danish-red/10 text-danish-red rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="text-center py-12 text-gray-400"><Users className="w-10 h-10 mx-auto mb-3 opacity-30" /><p>No members found</p></div>}
      </div>
    </motion.div>
  );
}
