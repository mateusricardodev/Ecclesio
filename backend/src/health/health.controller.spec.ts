import { ServiceUnavailableException } from '@nestjs/common';
import { HealthController } from './health.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('HealthController', () => {
  const makeController = (queryRaw: jest.Mock) =>
    new HealthController({ db: { $queryRaw: queryRaw } } as unknown as PrismaService);

  it('responde { ok: true } quando o banco responde', async () => {
    const queryRaw = jest.fn().mockResolvedValue([{ '?column?': 1 }]);
    await expect(makeController(queryRaw).check()).resolves.toEqual({ ok: true });
    expect(queryRaw).toHaveBeenCalledTimes(1);
  });

  it('lança 503 quando o banco falha', async () => {
    const queryRaw = jest.fn().mockRejectedValue(new Error('ECONNREFUSED'));
    await expect(makeController(queryRaw).check()).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
  });
});
