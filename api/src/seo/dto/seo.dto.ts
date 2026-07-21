import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreateSeoDto {
  @ApiProperty() @IsString() pageKey!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() title?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() description?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() keywords?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() ogImage?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() canonical?: string;
}

export class UpdateSeoDto extends PartialType(CreateSeoDto) {}
