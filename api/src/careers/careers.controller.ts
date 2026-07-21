import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { CareersService } from './careers.service';
import { CreateCareerDto, UpdateCareerDto } from './dto/career.dto';
import { Public, Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('Careers')
@Controller()
export class CareersController {
  constructor(private careersService: CareersService) {}

  @Public()
  @Get('public/careers')
  getPublic() {
    return this.careersService.findAll(true);
  }

  @Public()
  @Get('public/careers/:slug')
  getBySlug(@Param('slug') slug: string) {
    return this.careersService.findBySlug(slug);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EDITOR)
  @Get('admin/careers')
  getAdmin() {
    return this.careersService.findAll();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EDITOR)
  @Post('admin/careers')
  create(@Body() dto: CreateCareerDto) {
    return this.careersService.create(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EDITOR)
  @Put('admin/careers/:id')
  update(@Param('id') id: string, @Body() dto: UpdateCareerDto) {
    return this.careersService.update(id, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Delete('admin/careers/:id')
  remove(@Param('id') id: string) {
    return this.careersService.remove(id);
  }
}
