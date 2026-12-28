import { join } from 'path';
import { uploadsDir } from './uploads-dir.js';

describe('uploadsDir', () => {
  const original = process.env.UPLOADS_DIR;

  afterEach(() => {
    if (original === undefined) delete process.env.UPLOADS_DIR;
    else process.env.UPLOADS_DIR = original;
  });

  it('usa <cwd>/uploads quando UPLOADS_DIR não está definida', () => {
    delete process.env.UPLOADS_DIR;
    expect(uploadsDir()).toBe(join(process.cwd(), 'uploads'));
  });

  it('usa UPLOADS_DIR quando definida', () => {
    process.env.UPLOADS_DIR = '/app/uploads';
    expect(uploadsDir()).toBe('/app/uploads');
  });

  it('ignora UPLOADS_DIR vazia', () => {
    process.env.UPLOADS_DIR = '   ';
    expect(uploadsDir()).toBe(join(process.cwd(), 'uploads'));
  });
});
