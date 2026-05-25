import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, Search, Crown, GripVertical } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import ImageUpload from '@/components/ImageUpload';

export default function AdminBoard() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    name: '', role: '', title: '', email: '', photo: '', bio: '', linkedinUrl: '', displayOrder: '0', isActive: true,
  });

  const { data, refetch } = trpc.board.list.useQuery({ activeOnly: false, limit: 100 });
  const createMutation = trpc.board.create.useMutation({ onSuccess: () => { refetch(); setShowForm(false); resetForm(); toast.success('Board member added'); } });
  const updateMutation = trpc.board.update.useMutation({ onSuccess: () => { refetch(); setEditing(null); resetForm(); toast.success('Board member updated'); } });
  const deleteMutation = trpc.board.delete.useMutation({ onSuccess: () => { refetch(); toast.success('Board member removed'); } });

  const items = data?.items || [];
  const filtered = items.filter((m: any) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.role.toLowerCase().includes(search.toLowerCase())
  );

  const resetForm = () => setForm({ name: '', role: '', title: '', email: '', photo: '', bio: '', linkedinUrl: '', displayOrder: '0', isActive: true });

  const handleEdit = (member: any) => {
    setEditing(member);
    setForm({
      name: member.name, role: member.role, title: member.title || '', email: member.email || '',
      photo: member.photo || '', bio: member.bio || '', linkedinUrl: member.linkedinUrl || '',
      displayOrder: String(member.displayOrder || 0), isActive: member.isActive,
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      displayOrder: Number(form.displayOrder) || 0,
    };
    if (editing) {
      updateMutation.mutate({ id: editing.id, ...payload });
    } else {
      createMutation.mutate(payload as any);
    }
  };

  const moveItem = async (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= filtered.length) return;
    const item = filtered[index];
    const swapItem = filtered[newIndex];
    await Promise.all([
      updateMutation.mutateAsync({ id: item.id, displayOrder: swapItem.displayOrder || 0 }),
      updateMutation.mutateAsync({ id: swapItem.id, displayOrder: item.displayOrder || 0 }),
    ]);
    refetch();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-danish-navy">Board of Directors</h1>
          <p className="text-gray-500 text-sm mt-1">Manage the DanCham executive board members</p>
        </div>
        <Button onClick={() => { setShowForm(true); setEditing(null); resetForm(); }} className="bg-danish-navy hover:bg-danish-navy/90">
          <Plus className="w-4 h-4 mr-2" /> Add Member
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search board members..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-danish-navy">{editing ? 'Edit Board Member' : 'New Board Member'}</h3>
                <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder="Full Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                  <Input placeholder="Board Role * (e.g. Chairman)" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} required />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder="Job Title (e.g. CEO, Company Name)" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                  <Input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Photo</label>
                    <ImageUpload value={form.photo} onChange={(url) => setForm({ ...form, photo: url })} label="Board Member Photo" />
                  </div>
                  <div className="space-y-4">
                    <Input placeholder="LinkedIn URL" value={form.linkedinUrl} onChange={e => setForm({ ...form, linkedinUrl: e.target.value })} />
                    <Input placeholder="Display Order" type="number" value={form.displayOrder} onChange={e => setForm({ ...form, displayOrder: e.target.value })} />
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} /> Active (visible on website)
                    </label>
                  </div>
                </div>
                <textarea placeholder="Short bio / description" value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm min-h-[80px]" />
                <Button type="submit" className="bg-danish-navy hover:bg-danish-navy/90" disabled={createMutation.isPending || updateMutation.isPending}>
                  <Save className="w-4 h-4 mr-2" /> {editing ? 'Update' : 'Add Member'}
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
              <th className="text-left px-4 py-3 font-semibold text-gray-600 w-10">#</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Member</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Role</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Contact</th>
              <th className="text-center px-4 py-3 font-semibold text-gray-600">Status</th>
              <th className="text-right px-4 py-3 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((member: any, index: number) => (
              <tr key={member.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => moveItem(index, 'up')} className="p-0.5 hover:bg-gray-200 rounded text-gray-400 hover:text-gray-600" disabled={index === 0}>
                      <GripVertical className="w-3 h-3 rotate-90" />
                    </button>
                    <span className="text-xs text-gray-400 font-mono w-5 text-center">{member.displayOrder}</span>
                    <button onClick={() => moveItem(index, 'down')} className="p-0.5 hover:bg-gray-200 rounded text-gray-400 hover:text-gray-600" disabled={index === filtered.length - 1}>
                      <GripVertical className="w-3 h-3 -rotate-90" />
                    </button>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {member.photo ? (
                      <img src={member.photo} alt={member.name} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-danish-navy/10 flex items-center justify-center text-danish-navy font-bold text-xs">
                        {member.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <span className="font-medium text-danish-navy">{member.name}</span>
                      {member.title && <p className="text-gray-500 text-xs">{member.title}</p>}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1 text-sm text-gray-700">
                    <Crown className="w-3 h-3 text-warm-gold" />
                    {member.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500 text-xs">
                  {member.email && <div>{member.email}</div>}
                  {member.linkedinUrl && <div className="text-blue-500">LinkedIn</div>}
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${member.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                    {member.isActive ? 'Active' : 'Hidden'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => handleEdit(member)} className="p-1.5 hover:bg-warm-gold/10 text-warm-gold rounded-lg transition-colors"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => { if (confirm('Remove this board member?')) deleteMutation.mutate({ id: member.id }); }} className="p-1.5 hover:bg-danish-red/10 text-danish-red rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Crown className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No board members found</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
