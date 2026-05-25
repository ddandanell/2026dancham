import { z } from 'zod';
import { router, authedProcedure } from '../trpc';
import { writeFile } from 'fs/promises';
import { existsSync, mkdirSync } from 'fs';
import path from 'path';

const UPLOAD_DIR = path.resolve(process.cwd(), '../app/public/images/uploads');

export const uploadRouter = router({
  image: authedProcedure
    .input(z.object({
      dataUrl: z.string().regex(/^data:image\/(png|jpeg|jpg|webp);base64,/),
      filename: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      if (!existsSync(UPLOAD_DIR)) {
        mkdirSync(UPLOAD_DIR, { recursive: true });
      }

      const match = input.dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/);
      if (!match) throw new Error('Invalid image format');

      const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
      const base64Data = match[2];
      const buffer = Buffer.from(base64Data, 'base64');

      if (buffer.length > 5 * 1024 * 1024) {
        throw new Error('Image too large (max 5MB)');
      }

      const timestamp = Date.now();
      const filename = input.filename?.replace(/\.[^/.]+$/, '') || 'upload';
      const safeName = `${filename.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-${timestamp}.${ext}`;
      const filePath = path.join(UPLOAD_DIR, safeName);

      await writeFile(filePath, buffer);

      return {
        url: `/images/uploads/${safeName}`,
        filename: safeName,
        size: buffer.length,
      };
    }),
});
