import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { AboutService } from './about.service';
import { UpdateAboutPageDto } from './dto/about.dto';
import { Public, Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('About')
@Controller()
export class AboutController {
  constructor(private aboutService: AboutService) {}

  @Public()
  @Get('public/about')
  getPublic() {
    return this.aboutService.get();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EDITOR)
  @Get('admin/about')
  getAdmin() {
    return this.aboutService.get();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EDITOR)
  @Put('admin/about')
  update(@Body() dto: UpdateAboutPageDto) {
    return this.aboutService.update(dto);
  }
}
