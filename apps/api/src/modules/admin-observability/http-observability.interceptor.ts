import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { AdminObservabilityService, LogLevel } from './admin-observability.service';

@Injectable()
export class HttpObservabilityInterceptor implements NestInterceptor {
  constructor(private readonly observability: AdminObservabilityService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    if (context.getType() !== 'http') {
      return next.handle();
    }

    const req = context.switchToHttp().getRequest();
    const res = context.switchToHttp().getResponse();
    const start = Date.now();
    const method: string = req.method || 'GET';
    const path: string = req.originalUrl || req.url || '/';
    const ip: string =
      (req.headers?.['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
      req.ip ||
      'unknown';
    const userId: string | undefined = req.user?.id;

    // Avoid self-noise from polling the observability endpoints
    if (path.includes('/admin/observability')) {
      return next.handle();
    }

    return next.handle().pipe(
      tap(() => {
        const statusCode = res.statusCode || 200;
        const durationMs = Date.now() - start;
        const level: LogLevel =
          statusCode >= 500 ? 'ERROR' : statusCode >= 400 ? 'WARN' : 'INFO';

        this.observability.recordLog({
          level,
          method,
          path,
          statusCode,
          durationMs,
          ip,
          userId,
          message: `${method} ${path} -> ${statusCode} (${durationMs}ms)`,
        });
      }),
      catchError((err) => {
        const statusCode = err?.status || err?.getStatus?.() || 500;
        const durationMs = Date.now() - start;
        const level: LogLevel = statusCode >= 500 ? 'ERROR' : 'WARN';
        const message =
          err?.response?.message || err?.message || 'Unhandled exception';

        this.observability.recordLog({
          level,
          method,
          path,
          statusCode,
          durationMs,
          ip,
          userId,
          message: Array.isArray(message) ? message.join(', ') : String(message),
          errorStack: statusCode >= 500 ? err?.stack : undefined,
        });

        return throwError(() => err);
      }),
    );
  }
}
