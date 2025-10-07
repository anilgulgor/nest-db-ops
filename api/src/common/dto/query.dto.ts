import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class QueryDto {
  @ApiPropertyOptional({ 
    default: 1, 
    example: 1,
    description: 'Page number (starts from 1)'
  })
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ 
    default: 20, 
    example: 10,
    description: 'Number of items per page (max 100)'
  })
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 20;

  @ApiPropertyOptional({ 
    description: 'Sort fields (comma separated). Prefix with - for descending order',
    examples: {
      'default': { value: '-createdAt', description: 'Sort by creation date (newest first)' },
      'name_asc': { value: 'name', description: 'Sort by name (A-Z)' },
      'price_desc': { value: '-price', description: 'Sort by price (highest first)' },
      'multiple': { value: '-price,name', description: 'Sort by price desc, then name asc' }
    }
  })
  @IsString()
  @IsOptional()
  sort?: string;

  @ApiPropertyOptional({ 
    description: 'Free-text search term',
    example: 'gaming laptop',
    examples: {
      'single_word': { value: 'gaming', description: 'Search for "gaming"' },
      'multiple_words': { value: 'gaming laptop', description: 'Search for "gaming laptop"' }
    }
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({ 
    description: 'Filter parameters (key=value format)',
    examples: {
      'boolean': { value: 'isPublished=true', description: 'Filter published items' },
      'exact_match': { value: 'status=PAID', description: 'Filter by exact status' },
      'in_list': { value: 'tags=in:(electronics,gaming)', description: 'Filter by tags in list' },
      'range': { value: 'price=between:(100,1000)', description: 'Filter by price range' },
      'array_any': { value: 'tags=has:any:(gaming,electronics)', description: 'Filter items with any of these tags' },
      'array_all': { value: 'tags=has:all:(gaming,electronics)', description: 'Filter items with all of these tags' }
    }
  })
  @IsOptional()
  filters?: Record<string, string>;
}

export type PaginationMeta = {
  readonly page: number;
  readonly limit: number;
  readonly total: number;
  readonly totalPages: number;
};