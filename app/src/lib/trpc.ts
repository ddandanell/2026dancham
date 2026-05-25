import { createTRPCReact, httpLink } from '@trpc/react-query';
import superjson from 'superjson';
import type { AppRouter } from '../../../server/src/routers/_app';

export const trpc = createTRPCReact<AppRouter>();

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

export const trpcClient = trpc.createClient({
  links: [
    httpLink({
      url: `${API_URL}/trpc`,
      transformer: superjson,
      headers() {
        const token = localStorage.getItem('dancham_token');
        return token ? { Authorization: `Bearer ${token}` } : {};
      },
    }),
  ],
});
