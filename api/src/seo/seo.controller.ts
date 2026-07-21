import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { SeoService } from './seo.service';
import { CreateSeoDto, UpdateSeoDto } from './dto/seo.dto';
import { Public, Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('SEO')
@Controller()
export class SeoController {
  constructor(private seoService: SeoService) {}

  @Public()
  @Get('public/seo')
  getPublic() {
    return this.seoService.findAll();
  }

  @Public()
  @Get('public/seo/:pageKey')
  getByPage(@Param('pageKey') pageKey: string) {
    return this.seoService.findByPageKey(pageKey);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('admin/seo')
  getAdmin() {
    return this.seoService.findAll();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Post('admin/seo')
  create(@Body() dto: CreateSeoDto) {
    return this.seoService.create(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Put('admin/seo/:pageKey')
  update(@Param('pageKey') pageKey: string, @Body() dto: UpdateSeoDto) {
    return this.seoService.update(pageKey, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN)
  @Delete('admin/seo/:pageKey')
  remove(@Param('pageKey') pageKey: string) {
    return this.seoService.remove(pageKey);
  }
}
