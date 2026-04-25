"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let JobsService = class JobsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createJob(tenantId, createJobDto) {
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
    async getJob(id, tenantId) {
        return await this.prisma.job.findFirst({
            where: { id, tenantId },
            include: {
                checklist: { include: { item: true } },
                cleaners: { include: { user: true } },
            },
        });
    }
    async listJobs(tenantId) {
        return await this.prisma.job.findMany({
            where: { tenantId },
            include: {
                checklist: true,
                cleaners: true,
            },
            orderBy: { date: 'asc' },
        });
    }
    async listJobsForToday(tenantId) {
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
    async updateJob(id, updateJobDto, tenantId) {
        const job = await this.prisma.job.findFirst({
            where: { id, tenantId },
        });
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        return await this.prisma.job.update({
            where: { id },
            data: updateJobDto,
        });
    }
    async deleteJob(id, tenantId) {
        const job = await this.prisma.job.findFirst({
            where: { id, tenantId },
        });
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        return await this.prisma.job.delete({
            where: { id },
        });
    }
};
JobsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], JobsService);
exports.JobsService = JobsService;
//# sourceMappingURL=jobs.service.js.map