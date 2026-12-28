import { join } from 'path';

/**
 * Pasta onde banners e formulários enviados são gravados e de onde são
 * servidos em /uploads. Em produção (Railway) aponta para o volume montado;
 * localmente cai em <cwd>/uploads.
 */
export function uploadsDir(): string {
  return process.env.UPLOADS_DIR?.trim() || join(process.cwd(), 'uploads');
}
