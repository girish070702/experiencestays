import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Request } from 'express';
import { ModerationService } from './moderation.service';

@Injectable()
export class IpBlockGuard implements CanActivate {
  constructor(private readonly moderationService: ModerationService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const forwarded = req.headers['x-forwarded-for'];
    const rawIp = Array.isArray(forwarded)
      ? forwarded[0]
      : typeof forwarded === 'string'
        ? forwarded.split(',')[0]
        : req.ip;
    const clientIp = rawIp?.trim() || '';

    if (await this.moderationService.isIpBlocked(clientIp)) {
      throw new ForbiddenException(
        'Access denied: This network IP has been blocked due to suspicious activity.',
      );
    }

    return true;
  }
}
