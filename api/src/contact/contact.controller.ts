import { Controller, Get, Put, Post, Delete, Patch, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Throttle } from '@nestjs/throttler';
import { ContactService } from './contact.service';
import { ContactSubmissionDto, UpdateContactSettingsDto } from './dto/contact.dto';
import { Public, Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('Contact')
@Controller()
export class ContactController {
  constructor(private contactService: ContactService) {}

  @Public()
  @Get('public/contact')
  getPublicSettings() {
    return this.contactService.getSettings();
  }

  @Public()
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('public/contact/submit')
  submit(@Body() dto: ContactSubmissionDto) {
    return this.contactService.createSubmission(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('admin/contact/settings')
  getSettings() {
    return this.contactService.getSettings();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Put('admin/contact/settings')
  updateSettings(@Body() dto: UpdateContactSettingsDto) {
    return this.contactService.updateSettings(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EDITOR)
  @Get('admin/contact/submissions')
  getSubmissions() {
    return this.contactService.getSubmissions();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EDITOR)
  @Patch('admin/contact/submissions/:id/read')
  markRead(@Param('id') id: string) {
    return this.contactService.markRead(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Delete('admin/contact/submissions/:id')
  removeSubmission(@Param('id') id: string) {
    return this.contactService.removeSubmission(id);
  }
}
