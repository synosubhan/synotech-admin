import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSeoDto, UpdateSeoDto } from './dto/seo.dto';

@Injectable()
export class SeoService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.seoSettings.findMany({ orderBy: { pageKey: 'asc' } });
  }

  findByPageKey(pageKey: string) {
    return this.prisma.seoSettings.findUnique({ where: { pageKey } });
  }

  create(dto: CreateSeoDto) {
    return this.prisma.seoSettings.create({ data: dto });
  }

  async update(pageKey: string, dto: UpdateSeoDto) {
    const item = await this.prisma.seoSettings.findUnique({ where: { pageKey } });
    if (!item) throw new NotFoundException('SEO settings not found');
    return this.prisma.seoSettings.update({ where: { pageKey }, data: dto });
  }

  async remove(pageKey: string) {
    const item = await this.prisma.seoSettings.findUnique({ where: { pageKey } });
    if (!item) throw new NotFoundException('SEO settings not found');
    await this.prisma.seoSettings.delete({ where: { pageKey } });
    return { deleted: true };
  }
}
