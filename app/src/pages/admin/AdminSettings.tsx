import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Globe } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function AdminSettings() {
  const { data } = trpc.settings.get.useQuery();
  const updateMutation = trpc.settings.update.useMutation({
    onSuccess: () => toast.success('Settings saved'),
    onError: (err) => toast.error(err.message || 'Failed to save'),
  });

  const [form, setForm] = useState({
    companyName: '', tagline: '', email: '', phone: '', address: '',
    facebookUrl: '', linkedinUrl: '', instagramUrl: '', youtubeUrl: '',
    bankName: '', bankAccount: '', bankSwift: '',
    seoTitle: '', seoDescription: '', seoKeywords: '',
  });

  useEffect(() => {
    if (data) {
      setForm({
        companyName: data.companyName || '', tagline: data.tagline || '', email: data.email || '',
        phone: data.phone || '', address: data.address || '',
        facebookUrl: data.facebookUrl || '', linkedinUrl: data.linkedinUrl || '',
        instagramUrl: data.instagramUrl || '', youtubeUrl: data.youtubeUrl || '',
        bankName: data.bankName || '', bankAccount: data.bankAccount || '', bankSwift: data.bankSwift || '',
        seoTitle: data.seoTitle || '', seoDescription: data.seoDescription || '', seoKeywords: data.seoKeywords || '',
      });
    }
  }, [data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(form);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-danish-navy">Settings</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-danish-navy mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-warm-gold" /> Company Info
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Input placeholder="Company Name" value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} />
            <Input placeholder="Tagline" value={form.tagline} onChange={e => setForm({ ...form, tagline: e.target.value })} />
            <Input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            <Input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
          <textarea placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="w-full mt-4 px-3 py-2 border rounded-lg text-sm min-h-[80px]" />
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-danish-navy mb-4">Social Links</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Input placeholder="Facebook URL" value={form.facebookUrl} onChange={e => setForm({ ...form, facebookUrl: e.target.value })} />
            <Input placeholder="LinkedIn URL" value={form.linkedinUrl} onChange={e => setForm({ ...form, linkedinUrl: e.target.value })} />
            <Input placeholder="Instagram URL" value={form.instagramUrl} onChange={e => setForm({ ...form, instagramUrl: e.target.value })} />
            <Input placeholder="YouTube URL" value={form.youtubeUrl} onChange={e => setForm({ ...form, youtubeUrl: e.target.value })} />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-danish-navy mb-4">Bank Details</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <Input placeholder="Bank Name" value={form.bankName} onChange={e => setForm({ ...form, bankName: e.target.value })} />
            <Input placeholder="Account Number" value={form.bankAccount} onChange={e => setForm({ ...form, bankAccount: e.target.value })} />
            <Input placeholder="SWIFT Code" value={form.bankSwift} onChange={e => setForm({ ...form, bankSwift: e.target.value })} />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-danish-navy mb-4">SEO</h3>
          <Input placeholder="SEO Title" value={form.seoTitle} onChange={e => setForm({ ...form, seoTitle: e.target.value })} className="mb-4" />
          <textarea placeholder="SEO Description" value={form.seoDescription} onChange={e => setForm({ ...form, seoDescription: e.target.value })} className="w-full mb-4 px-3 py-2 border rounded-lg text-sm min-h-[60px]" />
          <Input placeholder="SEO Keywords (comma separated)" value={form.seoKeywords} onChange={e => setForm({ ...form, seoKeywords: e.target.value })} />
        </div>

        <Button type="submit" className="bg-danish-navy hover:bg-danish-navy/90" disabled={updateMutation.isPending}>
          <Save className="w-4 h-4 mr-2" /> Save Settings
        </Button>
      </form>
    </motion.div>
  );
}
