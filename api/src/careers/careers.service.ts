import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCareerDto, UpdateCareerDto } from './dto/career.dto';

@Injectable()
export class CareersService {
  constructor(private prisma: PrismaService) {}

  findAll(publishedOnly = false) {
    return this.prisma.career.findMany({
      where: publishedOnly ? { published: true } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const item = await this.prisma.career.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Career not found');
    return item;
  }

  async findBySlug(slug: string) {
    const item = await this.prisma.career.findUnique({ where: { slug } });
    if (!item || !item.published) throw new NotFoundException('Career not found');
    return item;
  }

  create(dto: CreateCareerDto) {
    return this.prisma.career.create({ data: dto });
  }

  async update(id: string, dto: UpdateCareerDto) {
    await this.findOne(id);
    return this.prisma.career.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.career.delete({ where: { id } });
    return { deleted: true };
  }
}
