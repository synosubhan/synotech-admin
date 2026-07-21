import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateHomePageDto } from './dto/home.dto';

@Injectable()
export class HomeService {
  constructor(private prisma: PrismaService) {}

  get() {
    return this.prisma.homePage.findUnique({ where: { id: 'home' } });
  }

  update(dto: UpdateHomePageDto) {
    return this.prisma.homePage.upsert({
      where: { id: 'home' },
      update: dto,
      create: { id: 'home', hero: dto.hero ?? {}, stats: dto.stats ?? [], sections: dto.sections ?? {} },
    });
  }
}
