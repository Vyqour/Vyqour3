import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

const DAY_MS = 24 * 60 * 60 * 1000;

function envDays(value: string | undefined, fallback: number): number {
  if (value === undefined || value.trim() === '') return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 ? n : fallback;
}

/**
 * DPDP retention: customer details sent to or received from the fulfilment
 * partner (Qikink) are copied into technical tables (API logs, job payloads,
 * webhook events, and the raw request/response stored on each order). Those
 * copies are only needed for debugging and reconciliation, so they are cleared
 * automatically after a fixed period. Order records themselves are kept as tax
 * and accounting law requires.
 *
 * Runs 2 minutes after the API starts and then every 24 hours. Because the
 * first run happens on every start, it still runs on hosting that sleeps when
 * idle. Periods can be changed with RETENTION_DAYS_QIKINK_LOGS (default 30)
 * and RETENTION_DAYS_ORDER_COPIES (default 90).
 */
@Injectable()
export class RetentionService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RetentionService.name);
  private firstRun?: NodeJS.Timeout;
  private timer?: NodeJS.Timeout;
  private running = false;

  constructor(private readonly prisma: PrismaService) {}

  onModuleInit() {
    if (process.env.NODE_ENV === 'test') return;
    this.firstRun = setTimeout(() => void this.runOnce(), 2 * 60 * 1000);
    this.firstRun.unref();
    this.timer = setInterval(() => void this.runOnce(), DAY_MS);
    this.timer.unref();
  }

  onModuleDestroy() {
    if (this.firstRun) clearTimeout(this.firstRun);
    if (this.timer) clearInterval(this.timer);
  }

  async runOnce() {
    if (this.running) return null;
    this.running = true;
    try {
      const logDays = envDays(process.env.RETENTION_DAYS_QIKINK_LOGS, 30);
      const orderDays = envDays(process.env.RETENTION_DAYS_ORDER_COPIES, 90);

      const apiLogs = await this.prisma.$executeRaw`
        UPDATE "qikink_api_logs"
        SET "requestBody" = NULL, "responseBody" = NULL
        WHERE "createdAt" < (NOW() AT TIME ZONE 'UTC') - make_interval(days => ${logDays}::int)
          AND ("requestBody" IS NOT NULL OR "responseBody" IS NOT NULL)`;

      const jobs = await this.prisma.$executeRaw`
        UPDATE "qikink_jobs"
        SET "payload" = NULL, "result" = NULL
        WHERE "completedAt" IS NOT NULL
          AND "completedAt" < (NOW() AT TIME ZONE 'UTC') - make_interval(days => ${logDays}::int)
          AND ("payload" IS NOT NULL OR "result" IS NOT NULL)`;

      const webhookEvents = await this.prisma.$executeRaw`
        UPDATE "qikink_webhook_events"
        SET "payload" = '{}'::jsonb
        WHERE "processed" = true
          AND "createdAt" < (NOW() AT TIME ZONE 'UTC') - make_interval(days => ${logDays}::int)
          AND "payload" <> '{}'::jsonb`;

      const orderCopies = await this.prisma.$executeRaw`
        UPDATE "orders"
        SET "qikinkPayload" = NULL, "qikinkResponse" = NULL
        WHERE "status"::text IN ('DELIVERED', 'CANCELLED', 'REFUNDED', 'RETURNED')
          AND "updatedAt" < (NOW() AT TIME ZONE 'UTC') - make_interval(days => ${orderDays}::int)
          AND ("qikinkPayload" IS NOT NULL OR "qikinkResponse" IS NOT NULL)`;

      const counts = { apiLogs, jobs, webhookEvents, orderCopies };
      // The audit record holds counts only, never personal data.
      await this.prisma.auditLog.create({
        data: {
          action: 'RETENTION_SCRUB',
          entity: 'Retention',
          entityId: 'qikink-copies',
          metadata: { ...counts, logDays, orderDays },
        },
      });
      this.logger.log(
        `Retention scrub done: ${JSON.stringify({ ...counts, logDays, orderDays })}`,
      );
      return counts;
    } catch (err) {
      this.logger.error(
        `Retention scrub failed: ${err instanceof Error ? err.message : String(err)}`,
      );
      return null;
    } finally {
      this.running = false;
    }
  }
}
