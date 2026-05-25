import { trpc } from '@/lib/trpc';

const fallbackSettings = {
  companyName: 'DanCham Indonesia',
  tagline: 'Bridging Danish & Indonesian Business Excellence',
  email: 'admin@dancham.id',
  phone: '+62 21 2277 2556',
  address: 'Alamanda Tower, 23rd Floor Unit B, Jl. TB Simatupang Kav 23-24, 12430 Jakarta, Indonesia',
  facebookUrl: '',
  linkedinUrl: 'https://www.linkedin.com/company/danish-indonesian-business-chamber/',
  instagramUrl: '',
  youtubeUrl: '',
  bankName: '',
  bankAccount: '',
  bankSwift: '',
  seoTitle: '',
  seoDescription: '',
  seoKeywords: '',
};

export function useSettings() {
  const { data, isLoading } = trpc.settings.get.useQuery();

  const settings = data ? { ...fallbackSettings, ...data } : fallbackSettings;

  return { settings, isLoading };
}
