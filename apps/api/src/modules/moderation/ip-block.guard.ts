import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Request } from 'express';
import { ModerationService } from './moderation.service';
import { extractTrustedClientIp } from '../../common/utils/client-ip.util';

@Injectable()
export class IpBlockGuard implements CanActivate {
  constructor(private readonly moderationService: ModerationService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const clientIp = extractTrustedClientIp(req) || '';

    if (await this.moderationService.isIpBlocked(clientIp)) {
      throw new ForbiddenException(
        'Access denied: This network IP has been blocked due to suspicious activity.',
      );
    }

    return true;
  }
}
