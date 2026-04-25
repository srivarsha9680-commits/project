"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const jobs_service_1 = require("./jobs.service");
const prisma_service_1 = require("../prisma/prisma.service");
describe('JobsService', () => {
    let service;
    let prismaService;
    const mockPrismaService = {
        job: {
            findMany: jest.fn(),
            findUnique: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        },
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                jobs_service_1.JobsService,
                {
                    provide: prisma_service_1.PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();
        service = module.get(jobs_service_1.JobsService);
        prismaService = module.get(prisma_service_1.PrismaService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
    describe('listJobs', () => {
        it('should return jobs for a tenant', async () => {
            const tenantId = 'tenant-id';
            const jobs = [
                {
                    id: 'job-1',
                    title: 'Clean Office',
                    description: 'Office cleaning task',
                    status: 'pending',
                    tenantId,
                    assignedToId: 'user-1',
                    scheduledDate: new Date(),
                },
                {
                    id: 'job-2',
                    title: 'Clean Kitchen',
                    description: 'Kitchen cleaning task',
                    status: 'completed',
                    tenantId,
                    assignedToId: 'user-2',
                    scheduledDate: new Date(),
                },
            ];
            mockPrismaService.job.findMany.mockResolvedValue(jobs);
            const result = await service.listJobs(tenantId);
            expect(result).toEqual(jobs);
            expect(mockPrismaService.job.findMany).toHaveBeenCalledWith({
                where: { tenantId },
                include: { assignedTo: true, checklist: true },
            });
        });
    });
    describe('listJobsForToday', () => {
        it('should return jobs scheduled for today', async () => {
            const tenantId = 'tenant-id';
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            const jobs = [
                {
                    id: 'job-1',
                    title: 'Clean Office',
                    description: 'Office cleaning task',
                    status: 'pending',
                    tenantId,
                    assignedToId: 'user-1',
                    scheduledDate: new Date(),
                },
            ];
            mockPrismaService.job.findMany.mockResolvedValue(jobs);
            const result = await service.listJobsForToday(tenantId);
            expect(result).toEqual(jobs);
            expect(mockPrismaService.job.findMany).toHaveBeenCalledWith({
                where: {
                    tenantId,
                    scheduledDate: {
                        gte: today,
                        lt: tomorrow,
                    },
                },
                include: { assignedTo: true, checklist: true },
            });
        });
    });
    describe('getJob', () => {
        it('should return a job by id and tenant', async () => {
            const jobId = 'job-id';
            const tenantId = 'tenant-id';
            const job = {
                id: jobId,
                title: 'Clean Office',
                description: 'Office cleaning task',
                status: 'pending',
                tenantId,
                assignedToId: 'user-1',
                scheduledDate: new Date(),
                assignedTo: { id: 'user-1', name: 'John Doe' },
                checklist: [],
            };
            mockPrismaService.job.findUnique.mockResolvedValue(job);
            const result = await service.getJob(jobId, tenantId);
            expect(result).toEqual(job);
            expect(mockPrismaService.job.findUnique).toHaveBeenCalledWith({
                where: { id: jobId, tenantId },
                include: { assignedTo: true, checklist: true },
            });
        });
        it('should throw error if job not found', async () => {
            mockPrismaService.job.findUnique.mockResolvedValue(null);
            await expect(service.getJob('job-id', 'tenant-id')).rejects.toThrow('Job not found');
        });
    });
    describe('createJob', () => {
        it('should create a new job', async () => {
            const tenantId = 'tenant-id';
            const createJobDto = {
                title: 'New Cleaning Job',
                description: 'Clean the office space',
                assignedToId: 'user-1',
                scheduledDate: new Date(),
            };
            const createdJob = {
                id: 'new-job-id',
                title: 'New Cleaning Job',
                description: 'Clean the office space',
                status: 'pending',
                tenantId,
                assignedToId: 'user-1',
                scheduledDate: createJobDto.scheduledDate,
            };
            mockPrismaService.job.create.mockResolvedValue(createdJob);
            const result = await service.createJob(tenantId, createJobDto);
            expect(result).toEqual(createdJob);
            expect(mockPrismaService.job.create).toHaveBeenCalledWith({
                data: {
                    title: createJobDto.title,
                    description: createJobDto.description,
                    assignedToId: createJobDto.assignedToId,
                    scheduledDate: createJobDto.scheduledDate,
                    status: 'pending',
                    tenantId,
                },
            });
        });
    });
    describe('updateJob', () => {
        it('should update a job', async () => {
            const jobId = 'job-id';
            const tenantId = 'tenant-id';
            const updateJobDto = {
                status: 'completed',
                title: 'Updated Job Title',
            };
            const existingJob = {
                id: jobId,
                title: 'Old Title',
                description: 'Old description',
                status: 'pending',
                tenantId,
                assignedToId: 'user-1',
                scheduledDate: new Date(),
            };
            const updatedJob = {
                ...existingJob,
                ...updateJobDto,
            };
            mockPrismaService.job.findUnique.mockResolvedValue(existingJob);
            mockPrismaService.job.update.mockResolvedValue(updatedJob);
            const result = await service.updateJob(jobId, updateJobDto, tenantId);
            expect(result).toEqual(updatedJob);
            expect(mockPrismaService.job.update).toHaveBeenCalledWith({
                where: { id: jobId, tenantId },
                data: updateJobDto,
            });
        });
        it('should throw error if job not found', async () => {
            mockPrismaService.job.findUnique.mockResolvedValue(null);
            await expect(service.updateJob('job-id', { status: 'completed' }, 'tenant-id')).rejects.toThrow('Job not found');
        });
    });
    describe('deleteJob', () => {
        it('should delete a job', async () => {
            const jobId = 'job-id';
            const tenantId = 'tenant-id';
            const job = {
                id: jobId,
                title: 'Clean Office',
                description: 'Office cleaning task',
                status: 'pending',
                tenantId,
                assignedToId: 'user-1',
                scheduledDate: new Date(),
            };
            mockPrismaService.job.findUnique.mockResolvedValue(job);
            mockPrismaService.job.delete.mockResolvedValue(job);
            const result = await service.deleteJob(jobId, tenantId);
            expect(result).toEqual(job);
            expect(mockPrismaService.job.delete).toHaveBeenCalledWith({
                where: { id: jobId, tenantId },
            });
        });
        it('should throw error if job not found', async () => {
            mockPrismaService.job.findUnique.mockResolvedValue(null);
            await expect(service.deleteJob('job-id', 'tenant-id')).rejects.toThrow('Job not found');
        });
    });
});
//# sourceMappingURL=jobs.service.spec.js.map