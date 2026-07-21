import { IsObject, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateAboutPageDto {
  @ApiPropertyOptional() @IsOptional() @IsObject() hero?: Record<string, unknown>;
  @ApiPropertyOptional() @IsOptional() @IsObject() story?: Record<string, unknown>;
  @ApiPropertyOptional() @IsOptional() @IsObject() mission?: Record<string, unknown>;
  @ApiPropertyOptional() @IsOptional() stats?: unknown[];
  @ApiPropertyOptional() @IsOptional() values?: unknown[];
}
