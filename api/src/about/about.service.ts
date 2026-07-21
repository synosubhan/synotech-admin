import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateAboutPageDto } from './dto/about.dto';

@Injectable()
export class AboutService {
  constructor(private prisma: PrismaService) {}

  get() {
    return this.prisma.aboutPage.findUnique({ where: { id: 'about' } });
  }

  update(dto: UpdateAboutPageDto) {
    return this.prisma.aboutPage.upsert({
      where: { id: 'about' },
      update: dto,
      create: {
        id: 'about',
        hero: dto.hero ?? {},
        story: dto.story ?? {},
        mission: dto.mission ?? {},
        stats: dto.stats ?? [],
        values: dto.values ?? [],
      },
    });
  }
}
