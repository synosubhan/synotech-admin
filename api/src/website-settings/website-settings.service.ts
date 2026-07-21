import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateWebsiteSettingsDto } from './dto/website-settings.dto';

@Injectable()
export class WebsiteSettingsService {
  constructor(private prisma: PrismaService) {}

  get() {
    return this.prisma.websiteSettings.findUnique({ where: { id: 'website' } });
  }

  update(dto: UpdateWebsiteSettingsDto) {
    return this.prisma.websiteSettings.upsert({
      where: { id: 'website' },
      update: dto,
      create: { id: 'website', ...dto },
    });
  }
}
