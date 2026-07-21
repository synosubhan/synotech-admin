import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBlogPostDto, UpdateBlogPostDto } from './dto/blog.dto';

@Injectable()
export class BlogService {
  constructor(private prisma: PrismaService) {}

  findAll(publishedOnly = false) {
    return this.prisma.blogPost.findMany({
      where: publishedOnly ? { published: true } : undefined,
      orderBy: { createdAt: 'desc' },
      include: { author: { select: { id: true, name: true } } },
    });
  }

  async findOne(id: string) {
    const item = await this.prisma.blogPost.findUnique({
      where: { id },
      include: { author: { select: { id: true, name: true } } },
    });
    if (!item) throw new NotFoundException('Blog post not found');
    return item;
  }

  async findBySlug(slug: string) {
    const item = await this.prisma.blogPost.findUnique({
      where: { slug },
      include: { author: { select: { id: true, name: true } } },
    });
    if (!item || !item.published) throw new NotFoundException('Blog post not found');
    return item;
  }

  create(dto: CreateBlogPostDto, authorId?: string) {
    return this.prisma.blogPost.create({
      data: {
        ...dto,
        authorId,
        publishedAt: dto.published ? new Date() : null,
      },
    });
  }

  async update(id: string, dto: UpdateBlogPostDto) {
    await this.findOne(id);
    const data = { ...dto } as Record<string, unknown>;
    if (dto.published === true) data.publishedAt = new Date();
    return this.prisma.blogPost.update({ where: { id }, data });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.blogPost.delete({ where: { id } });
    return { deleted: true };
  }
}
