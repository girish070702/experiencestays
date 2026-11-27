import { IsString, IsNotEmpty, IsOptional, IsEnum, IsBoolean, IsInt, Min } from 'class-validator';
import { HelpCategory } from '@experiencestays/database';

export class CreateHelpArticleDto {
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  title!: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsEnum(HelpCategory)
  category!: HelpCategory;

  @IsString()
  @IsNotEmpty({ message: 'Cover image URL is required' })
  coverImage!: string;

  @IsString()
  @IsNotEmpty({ message: 'Excerpt is required' })
  excerpt!: string;

  @IsString()
  @IsNotEmpty({ message: 'Content is required' })
  content!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  readingTime?: number;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;

  @IsOptional()
  @IsInt()
  displayOrder?: number;
}
