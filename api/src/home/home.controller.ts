import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { HomeService } from './home.service';
import { UpdateHomePageDto } from './dto/home.dto';
import { Public } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Home')
@Controller()
export class HomeController {
  constructor(private homeService: HomeService) {}

  @Public()
  @Get('public/home')
  getPublic() {
    return this.homeService.get();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EDITOR)
  @Get('admin/home')
  getAdmin() {
    return this.homeService.get();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EDITOR)
  @Put('admin/home')
  update(@Body() dto: UpdateHomePageDto) {
    return this.homeService.update(dto);
  }
}
