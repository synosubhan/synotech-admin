import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { existsSync, mkdirSync } from 'fs';
import { join, extname } from 'path';
import { randomUUID } from 'crypto';

const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml', 'application/pdf'];

@Injectable()
export class MediaService {
  private uploadDir = process.env.UPLOAD_DIR || './uploads';

  constructor(private prisma: PrismaService) {
    if (!existsSync(this.uploadDir)) mkdirSync(this.uploadDir, { recursive: true });
  }

  findAll() {
    return this.prisma.media.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async upload(file: Express.Multer.File, userId?: string, alt?: string) {
    if (!ALLOWED_MIME.includes(file.mimetype)) {
      throw new BadRequestException('File type not allowed');
    }

    const ext = extname(file.originalname);
    const filename = `${randomUUID()}${ext}`;
    const filepath = join(this.uploadDir, filename);
    const { writeFileSync } = await import('fs');
    writeFileSync(filepath, file.buffer);

    const url = `/uploads/${filename}`;
    return this.prisma.media.create({
      data: {
        filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        url,
        alt,
        uploadedById: userId,
      },
    });
  }

  async remove(id: string) {
    const media = await this.prisma.media.findUnique({ where: { id } });
    if (!media) throw new BadRequestException('Media not found');

    const filepath = join(this.uploadDir, media.filename);
    const { unlinkSync } = await import('fs');
    if (existsSync(filepath)) unlinkSync(filepath);

    await this.prisma.media.delete({ where: { id } });
    return { deleted: true };
  }
}
