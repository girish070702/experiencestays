import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthenticatedUser } from '@experiencestays/types';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { WishlistService } from './wishlist.service';

@Controller('wishlists')
@UseGuards(JwtAuthGuard)
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get('ids')
  @HttpCode(HttpStatus.OK)
  async getMyWishlistIds(@CurrentUser() user: AuthenticatedUser) {
    const listingIds = await this.wishlistService.getMyWishlistIds(user.id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Wishlist IDs retrieved',
      data: { listingIds },
    };
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async getMyWishlist(@CurrentUser() user: AuthenticatedUser) {
    const items = await this.wishlistService.getMyWishlist(user.id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Wishlist retrieved',
      data: items,
    };
  }

  @Post(':listingId/toggle')
  @HttpCode(HttpStatus.OK)
  async toggle(
    @CurrentUser() user: AuthenticatedUser,
    @Param('listingId', new ParseUUIDPipe()) listingId: string,
  ) {
    const data = await this.wishlistService.toggleWishlistItem(user.id, listingId);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: data.saved ? 'Added to wishlist' : 'Removed from wishlist',
      data,
    };
  }
}
