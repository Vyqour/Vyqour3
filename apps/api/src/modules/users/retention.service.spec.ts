import { RetentionService } from './retention.service';

describe('RetentionService', () => {
  it('clears the four copy tables and writes an audit record with counts only', async () => {
    const prisma: any = {
      $executeRaw: jest.fn().mockResolvedValue(2),
      auditLog: { create: jest.fn().mockResolvedValue({}) },
    };
    const service = new RetentionService(prisma);

    const result = await service.runOnce();

    expect(prisma.$executeRaw).toHaveBeenCalledTimes(4);
    expect(result).toEqual({
      apiLogs: 2,
      jobs: 2,
      webhookEvents: 2,
      orderCopies: 2,
    });
    expect(prisma.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ action: 'RETENTION_SCRUB' }),
      }),
    );
  });

  it('does not throw when the database fails, and allows a later run', async () => {
    const prisma: any = {
      $executeRaw: jest
        .fn()
        .mockRejectedValueOnce(new Error('db down'))
        .mockResolvedValue(0),
      auditLog: { create: jest.fn().mockResolvedValue({}) },
    };
    const service = new RetentionService(prisma);

    await expect(service.runOnce()).resolves.toBeNull();
    await expect(service.runOnce()).resolves.toEqual({
      apiLogs: 0,
      jobs: 0,
      webhookEvents: 0,
      orderCopies: 0,
    });
  });
});
