import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginationQueryDto } from './pagination-query.dto';
export class FilterQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Inclusive ISO-8601 lower date bound' }) @IsOptional() @IsDateString() from?: string;
  @ApiPropertyOptional({ description: 'Inclusive ISO-8601 upper date bound' }) @IsOptional() @IsDateString() to?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) status?: string;
  @ApiPropertyOptional({ enum: ['createdAt', 'updatedAt', 'name'] }) @IsOptional() @IsIn(['createdAt', 'updatedAt', 'name']) sortBy = 'createdAt';
  @ApiPropertyOptional({ description: 'Resource-specific relation filter, e.g. organizationId' }) @IsOptional() @IsString() @MaxLength(100) relationId?: string;
}
