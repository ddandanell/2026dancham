import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, Search, Shield, User } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function AdminUsers() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'editor' as 'admin' | 'editor' });

  const { data, refetch } = trpc.users.list.useQuery();
  const createMutation = trpc.users.create.useMutation({
    onSuccess: () => { refetch(); setShowForm(false); resetForm(); toast.success('User created'); },
    onError: (err) => toast.error(err.message || 'Failed to create user'),
  });
  const updateMutation = trpc.users.update.useMutation({
    onSuccess: () => { refetch(); setEditing(null); resetForm(); toast.success('User updated'); },
    onError: (err) => toast.error(err.message || 'Failed to update user'),
  });
  const deleteMutation = trpc.users.delete.useMutation({
    onSuccess: () => { refetch(); toast.success('User deleted'); },
    onError: (err) => toast.error(err.message || 'Failed to delete user'),
  });

  const items = (data as any)?.items || [];
  const filtered = items.filter((u: any) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const resetForm = () => setForm({ name: '', email: '', password: '', role: 'editor' });

  const handleEdit = (user: any) => {
    setEditing(user);
    setForm({ name: user.name, email: user.email, password: '', role: user.role });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      const payload: any = { id: editing.id, name: form.name, email: form.email, role: form.role };
      if (form.password) payload.password = form.password;
      updateMutation.mutate(payload);
    } else {
      createMutation.mutate(form);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-danish-navy">Users</h1>
        <Button onClick={() => { setShowForm(true); setEditing(null); resetForm(); }} className="bg-danish-navy hover:bg-danish-navy/90">
          <Plus className="w-4 h-4 mr-2" /> New User
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-danish-navy">{editing ? 'Edit User' : 'New User'}</h3>
            <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
            <Input placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <Input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            <Input type="password" placeholder={editing ? 'New password (leave blank to keep)' : 'Password (min 6 chars)'} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required={!editing} />
            <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value as 'admin' | 'editor' })} className="w-full px-3 py-2 border rounded-lg text-sm">
              <option value="editor">Editor — Can manage news & events</option>
              <option value="admin">Admin — Full access</option>
            </select>
            <Button type="submit" className="bg-danish-navy hover:bg-danish-navy/90" disabled={createMutation.isPending || updateMutation.isPending}>
              <Save className="w-4 h-4 mr-2" /> {editing ? 'Update' : 'Create'}
            </Button>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100"><tr>
            <th className="text-left px-4 py-3 font-semibold text-gray-600">User</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600">Role</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600">Last Login</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600">Created</th>
            <th className="text-right px-4 py-3 font-semibold text-gray-600">Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map((u: any) => (
              <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-danish-navy/5 flex items-center justify-center">
                      <span className="text-danish-navy font-bold text-sm">{u.name[0]}</span>
                    </div>
                    <div>
                      <div className="font-medium text-danish-navy">{u.name}</div>
                      <div className="text-gray-400 text-xs">{u.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                    u.role === 'admin' ? 'bg-danish-navy text-white' : 'bg-warm-gold/10 text-warm-gold'
                  }`}>
                    {u.role === 'admin' ? <Shield className="w-3 h-3" /> : <User className="w-3 h-3" />}
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500">{u.lastLogin ? new Date(u.lastLogin).toLocaleDateString() : 'Never'}</td>
                <td className="px-4 py-3 text-gray-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => handleEdit(u)} className="p-1.5 hover:bg-warm-gold/10 text-warm-gold rounded-lg"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => { if (confirm('Delete this user?')) deleteMutation.mutate({ id: u.id }); }} className="p-1.5 hover:bg-danish-red/10 text-danish-red rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="text-center py-12 text-gray-400"><User className="w-10 h-10 mx-auto mb-3 opacity-30" /><p>No users found</p></div>}
      </div>
    </motion.div>
  );
}
