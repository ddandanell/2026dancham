import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const loginMutation = trpc.auth.login.useMutation({
    onSuccess: (data) => {
      localStorage.setItem('dancham_token', data.token);
      toast.success('Welcome back, ' + data.user.name);
      navigate('/admin');
    },
    onError: (err) => {
      toast.error(err.message || 'Invalid credentials');
    },
  });

  useEffect(() => {
    const token = localStorage.getItem('dancham_token');
    if (token) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(form);
  };

  return (
    <div className="min-h-[100dvh] bg-gradient-hero flex items-center justify-center px-4">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-warm-gold rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-danish-red rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 bg-white rounded-2xl p-8 md:p-10 shadow-2xl w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-warm-gold to-yellow-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white font-bold text-2xl font-sora">D</span>
          </div>
          <h1 className="text-2xl font-bold text-danish-navy">Admin Login</h1>
          <p className="text-gray-500 mt-2">DanCham Indonesia Management Panel</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
            <Input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="admin@dancham.id"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Password</label>
            <Input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••"
              required
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-danish-navy hover:bg-danish-navy/90 text-white py-6 font-semibold"
            disabled={loginMutation.isPending}
          >
            <LogIn className="w-4 h-4 mr-2" />
            {loginMutation.isPending ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-6">
          Default: admin@dancham.id / admin123
        </p>
        <Link
          to="/"
          className="block text-center text-danish-navy text-sm mt-4 hover:text-warm-gold transition-colors"
        >
          &larr; Back to Website
        </Link>
      </motion.div>
    </div>
  );
}
