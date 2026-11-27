import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  Req,
} from '@nestjs/common';
import { HelpService } from './help.service';
import { CreateHelpQueryDto } from './dto/create-help-query.dto';
import { CreateHelpArticleDto } from './dto/create-help-article.dto';
import { UpdateQueryStatusDto } from './dto/update-query-status.dto';
import { HelpCategory, QueryStatus } from '@experiencestays/database';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RoleType } from '@experiencestays/types';

@Controller('help')
export class HelpController {
  constructor(private readonly service: HelpService) {}

  // ==========================================================================
  // PUBLIC HELP CENTRE ENDPOINTS
  // ==========================================================================

  @Get('articles')
  async getArticles(
    @Query('category') category?: HelpCategory,
    @Query('search') search?: string,
  ) {
    const list = await this.service.getArticles(category, search);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Help articles retrieved successfully.',
      data: list,
    };
  }

  @Get('articles/:slug')
  async getArticleBySlug(@Param('slug') slug: string) {
    const article = await this.service.getArticleBySlug(slug);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Help article details retrieved successfully.',
      data: article,
    };
  }

  @Post('queries')
  @HttpCode(HttpStatus.CREATED)
  async submitQuery(@Body() dto: CreateHelpQueryDto, @Req() req: any) {
    const userId = req.user?.id;
    const result = await this.service.submitQuery(dto, userId);

    return {
      success: true,
      statusCode: HttpStatus.CREATED,
      message: 'Help query submitted successfully. Our team will review your inquiry.',
      data: result,
    };
  }

  // ==========================================================================
  // PROTECTED SUPER ADMIN CMS & QUERIES DESK ENDPOINTS
  // ==========================================================================

  @Get('admin/articles')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async getAdminArticles(
    @Query('category') category?: HelpCategory,
    @Query('search') search?: string,
  ) {
    const list = await this.service.getAdminArticles(category, search);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Admin articles retrieved successfully.',
      data: list,
    };
  }

  @Post('admin/articles')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  @HttpCode(HttpStatus.CREATED)
  async createArticle(@Body() dto: CreateHelpArticleDto) {
    const article = await this.service.createArticle(dto);
    return {
      success: true,
      statusCode: HttpStatus.CREATED,
      message: 'Help article created successfully.',
      data: article,
    };
  }

  @Patch('admin/articles/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async updateArticle(
    @Param('id') id: string,
    @Body() dto: Partial<CreateHelpArticleDto>,
  ) {
    const article = await this.service.updateArticle(id, dto);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Help article updated successfully.',
      data: article,
    };
  }

  @Delete('admin/articles/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async deleteArticle(@Param('id') id: string) {
    await this.service.deleteArticle(id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Help article deleted successfully.',
    };
  }

  @Get('admin/queries')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async getAdminQueries(
    @Query('status') status?: QueryStatus,
    @Query('category') category?: HelpCategory,
    @Query('search') search?: string,
  ) {
    const list = await this.service.getAdminQueries(status, category, search);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Inbound queries retrieved successfully.',
      data: list,
    };
  }

  @Get('admin/queries/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async getQueryById(@Param('id') id: string) {
    const query = await this.service.getQueryById(id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Query details retrieved successfully.',
      data: query,
    };
  }

  @Patch('admin/queries/:id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async updateQueryStatus(
    @Param('id') id: string,
    @Body() dto: UpdateQueryStatusDto,
  ) {
    const updated = await this.service.updateQueryStatus(id, dto);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: `Query marked as ${dto.status} successfully.`,
      data: updated,
    };
  }
}
