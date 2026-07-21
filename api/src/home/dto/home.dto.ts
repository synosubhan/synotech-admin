import { IsObject, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateHomePageDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  hero?: Record<string, unknown>;

  @ApiPropertyOptional()
  @IsOptional()
  stats?: unknown[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  sections?: Record<string, unknown>;
}
