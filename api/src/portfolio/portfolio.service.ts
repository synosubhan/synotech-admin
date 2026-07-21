import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePortfolioDto, UpdatePortfolioDto } from './dto/portfolio.dto';

@Injectable()
export class PortfolioService {
  constructor(private prisma: PrismaService) {}

  findAll(publishedOnly = false) {
    return this.prisma.portfolioItem.findMany({
      where: publishedOnly ? { published: true } : undefined,
      orderBy: { sortOrder: 'asc' },
    });
  }

  async findOne(id: string) {
    const item = await this.prisma.portfolioItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Portfolio item not found');
    return item;
  }

  create(dto: CreatePortfolioDto) {
    return this.prisma.portfolioItem.create({ data: dto });
  }

  async update(id: string, dto: UpdatePortfolioDto) {
    await this.findOne(id);
    return this.prisma.portfolioItem.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.portfolioItem.delete({ where: { id } });
    return { deleted: true };
  }
}
