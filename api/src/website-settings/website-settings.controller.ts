import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { WebsiteSettingsService } from './website-settings.service';
import { UpdateWebsiteSettingsDto } from './dto/website-settings.dto';
import { Public, Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('Website Settings')
@Controller()
export class WebsiteSettingsController {
  constructor(private websiteSettingsService: WebsiteSettingsService) {}

  @Public()
  @Get('public/website-settings')
  getPublic() {
    return this.websiteSettingsService.get();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('admin/website-settings')
  getAdmin() {
    return this.websiteSettingsService.get();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Put('admin/website-settings')
  update(@Body() dto: UpdateWebsiteSettingsDto) {
    return this.websiteSettingsService.update(dto);
  }
}
