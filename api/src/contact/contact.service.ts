import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ContactSubmissionDto, UpdateContactSettingsDto } from './dto/contact.dto';

@Injectable()
export class ContactService {
  constructor(private prisma: PrismaService) {}

  getSettings() {
    return this.prisma.contactSettings.findUnique({ where: { id: 'contact' } });
  }

  updateSettings(dto: UpdateContactSettingsDto) {
    return this.prisma.contactSettings.upsert({
      where: { id: 'contact' },
      update: dto,
      create: { id: 'contact', ...dto },
    });
  }

  createSubmission(dto: ContactSubmissionDto) {
    return this.prisma.contactSubmission.create({ data: dto });
  }

  getSubmissions() {
    return this.prisma.contactSubmission.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async markRead(id: string) {
    const item = await this.prisma.contactSubmission.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Submission not found');
    return this.prisma.contactSubmission.update({ where: { id }, data: { isRead: true } });
  }

  async removeSubmission(id: string) {
    const item = await this.prisma.contactSubmission.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Submission not found');
    await this.prisma.contactSubmission.delete({ where: { id } });
    return { deleted: true };
  }
}
