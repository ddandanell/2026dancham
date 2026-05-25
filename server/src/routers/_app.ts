import { router } from '../trpc';
import { authRouter } from './auth';
import { newsRouter } from './news';
import { eventsRouter } from './events';
import { membersRouter } from './members';
import { settingsRouter } from './settings';
import { pagesRouter } from './pages';
import { usersRouter } from './users';
import { uploadRouter } from './upload';
import { boardRouter } from './board';
import { partnersRouter } from './partners';
import { galleryRouter } from './gallery';

export const appRouter = router({
  auth: authRouter,
  news: newsRouter,
  events: eventsRouter,
  members: membersRouter,
  board: boardRouter,
  settings: settingsRouter,
  pages: pagesRouter,
  users: usersRouter,
  upload: uploadRouter,
  partners: partnersRouter,
  gallery: galleryRouter,
});

export type AppRouter = typeof appRouter;
