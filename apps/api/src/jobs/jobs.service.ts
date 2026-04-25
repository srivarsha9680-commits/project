import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateJobDto, UpdateJobDto } from './dto/job.dto';

@Injectable()
export class JobsService {
    constructor(private prisma: PrismaService) { }

    async createJob(tenantId: string, createJobDto: CreateJobDto) {
        return await this.prisma.job.create({
            data: {
                tenantId,
                date: new Date(createJobDto.date),
                address: createJobDto.address,
                notes: createJobDto.notes,
                status: 'scheduled',
            },
        });
    }

    async getJob(id: string, tenantId: string) {
        return await this.prisma.job.findFirst({
            where: { id, tenantId },
            include: {
                checklist: { include: { item: true } },
                cleaners: { include: { user: true } },
            },
        });
    }

    async listJobs(tenantId: string) {
        return await this.prisma.job.findMany({
            where: { tenantId },
            include: {
                checklist: true,
                cleaners: true,
            },
            orderBy: { date: 'asc' },
        });
    }

    async listJobsForToday(tenantId: string) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        return await this.prisma.job.findMany({
            where: {
                tenantId,
                date: {
                    gte: today,
                    lt: tomorrow,
                },
            },
            include: {
                checklist: true,
                cleaners: true,
            },
        });
    }

    async updateJob(id: string, updateJobDto: UpdateJobDto, tenantId: string) {
        const job = await this.prisma.job.findFirst({
            where: { id, tenantId },
        });

        if (!job) {
            throw new NotFoundException('Job not found');
        }

        return await this.prisma.job.update({
            where: { id },
            data: updateJobDto,
        });
    }

    async deleteJob(id: string, tenantId: string) {
        const job = await this.prisma.job.findFirst({
            where: { id, tenantId },
        });

        if (!job) {
            throw new NotFoundException('Job not found');
        }

        return await this.prisma.job.delete({
            where: { id },
        });
    }
}