import { Injectable } from '@nestjs/common';
import * as os from 'os';
import { PrismaService } from '../prisma/prisma.service';

export type LogLevel = 'INFO' | 'WARN' | 'ERROR';

export interface BackendLogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  method: string;
  path: string;
  statusCode: number;
  durationMs: number;
  ip: string;
  userId?: string;
  message: string;
  errorStack?: string;
}

const MAX_LOG_BUFFER = 500;
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

@Injectable()
export class AdminObservabilityService {
  private readonly logs: BackendLogEntry[] = [];
  private sequence = 0;

  constructor(private readonly prisma: PrismaService) {}

  private pruneExpiredLogs() {
    const cutoff = Date.now() - SEVEN_DAYS_MS;
    while (this.logs.length > 0) {
      const oldest = this.logs[this.logs.length - 1];
      if (!oldest || new Date(oldest.timestamp).getTime() >= cutoff) break;
      this.logs.pop();
    }
  }

  recordLog(entry: Omit<BackendLogEntry, 'id' | 'timestamp'>) {
    this.pruneExpiredLogs();
    this.sequence += 1;
    const record: BackendLogEntry = {
      id: `log-${Date.now()}-${this.sequence}`,
      timestamp: new Date().toISOString(),
      ...entry,
    };
    this.logs.unshift(record);
    if (this.logs.length > MAX_LOG_BUFFER) {
      this.logs.length = MAX_LOG_BUFFER;
    }
  }

  getLogs(params: {
    level?: string;
    method?: string;
    search?: string;
    limit?: number;
  }) {
    this.pruneExpiredLogs();
    const levelFilter = params.level?.toUpperCase();
    const methodFilter = params.method?.toUpperCase();
    const searchLower = params.search?.trim().toLowerCase();
    const limit = Math.min(Math.max(params.limit || 100, 1), MAX_LOG_BUFFER);

    const filtered = this.logs.filter((item) => {
      if (levelFilter && levelFilter !== 'ALL' && item.level !== levelFilter) {
        return false;
      }
      if (methodFilter && methodFilter !== 'ALL' && item.method !== methodFilter) {
        return false;
      }
      if (searchLower) {
        const haystack = `${item.method} ${item.path} ${item.message} ${item.ip} ${item.userId || ''}`.toLowerCase();
        if (!haystack.includes(searchLower)) return false;
      }
      return true;
    });

    const summary = {
      total: this.logs.length,
      info: this.logs.filter((l) => l.level === 'INFO').length,
      warn: this.logs.filter((l) => l.level === 'WARN').length,
      error: this.logs.filter((l) => l.level === 'ERROR').length,
    };

    return {
      logs: filtered.slice(0, limit),
      summary,
    };
  }

  clearLogs() {
    const cleared = this.logs.length;
    this.logs.length = 0;
    return { cleared };
  }

  async getSystemHealth() {
    const dbStart = Date.now();
    let dbStatus: 'UP' | 'DOWN' = 'UP';
    let dbLatencyMs = 0;
    let counts = {
      users: 0,
      hostApplications: 0,
      helpQueries: 0,
      blockedIps: 0,
      adminNotifications: 0,
    };

    try {
      await this.prisma.$queryRaw`SELECT 1`;
      dbLatencyMs = Date.now() - dbStart;
      const [users, hostApplications, helpQueries, blockedIps, adminNotifications] =
        await Promise.all([
          this.prisma.user.count(),
          this.prisma.hostApplication.count(),
          this.prisma.helpQuery.count(),
          this.prisma.blockedIp.count(),
          this.prisma.adminNotification.count(),
        ]);
      counts = { users, hostApplications, helpQueries, blockedIps, adminNotifications };
    } catch {
      dbStatus = 'DOWN';
      dbLatencyMs = Date.now() - dbStart;
    }

    const mem = process.memoryUsage();
    const totalMem = os.totalmem();
    const freeMem = os.freemem();
    const usedMem = totalMem - freeMem;

    const totalReqs = this.logs.length;
    const errorReqs = this.logs.filter((l) => l.level === 'ERROR').length;
    const warnReqs = this.logs.filter((l) => l.level === 'WARN').length;
    const avgDurationMs =
      totalReqs > 0
        ? Math.round(
            this.logs.reduce((acc, l) => acc + l.durationMs, 0) / totalReqs,
          )
        : 0;

    return {
      status: dbStatus === 'UP' ? 'HEALTHY' : 'DEGRADED',
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
      environment: process.env.NODE_ENV || 'development',
      nodeVersion: process.version,
      platform: `${os.platform()} (${os.arch()})`,
      cpuCores: os.cpus().length,
      memory: {
        rssMb: Math.round(mem.rss / 1024 / 1024),
        heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
        heapTotalMb: Math.round(mem.heapTotal / 1024 / 1024),
        systemTotalMb: Math.round(totalMem / 1024 / 1024),
        systemUsedMb: Math.round(usedMem / 1024 / 1024),
        systemUsagePercent: Math.round((usedMem / totalMem) * 100),
      },
      database: {
        status: dbStatus,
        latencyMs: dbLatencyMs,
        counts,
      },
      traffic: {
        bufferedRequests: totalReqs,
        errorCount: errorReqs,
        warnCount: warnReqs,
        avgResponseMs: avgDurationMs,
      },
    };
  }
}
