import { PrismaService } from '../prisma/prisma.service';
import { CreateJobDto, UpdateJobDto } from './dto/job.dto';
export declare class JobsService {
    private prisma;
    constructor(prisma: PrismaService);
    createJob(tenantId: string, createJobDto: CreateJobDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        date: Date;
        status: import(".prisma/client").$Enums.JobStatus;
        address: string;
        notes: string;
        userId: string;
    }>;
    getJob(id: string, tenantId: string): Promise<{
        checklist: ({
            item: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                tenantId: string;
                text: string;
                isDefault: boolean;
            };
        } & {
            id: string;
            notes: string;
            completed: boolean;
            jobId: string;
            checklistItemId: string;
            completedAt: Date;
        })[];
        cleaners: ({
            user: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                tenantId: string;
                email: string;
                passwordHash: string;
                role: import(".prisma/client").$Enums.Role;
            };
        } & {
            id: string;
            userId: string;
            jobId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        date: Date;
        status: import(".prisma/client").$Enums.JobStatus;
        address: string;
        notes: string;
        userId: string;
    }>;
    listJobs(tenantId: string): Promise<({
        checklist: {
            id: string;
            notes: string;
            completed: boolean;
            jobId: string;
            checklistItemId: string;
            completedAt: Date;
        }[];
        cleaners: {
            id: string;
            userId: string;
            jobId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        date: Date;
        status: import(".prisma/client").$Enums.JobStatus;
        address: string;
        notes: string;
        userId: string;
    })[]>;
    listJobsForToday(tenantId: string): Promise<({
        checklist: {
            id: string;
            notes: string;
            completed: boolean;
            jobId: string;
            checklistItemId: string;
            completedAt: Date;
        }[];
        cleaners: {
            id: string;
            userId: string;
            jobId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        date: Date;
        status: import(".prisma/client").$Enums.JobStatus;
        address: string;
        notes: string;
        userId: string;
    })[]>;
    updateJob(id: string, updateJobDto: UpdateJobDto, tenantId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        date: Date;
        status: import(".prisma/client").$Enums.JobStatus;
        address: string;
        notes: string;
        userId: string;
    }>;
    deleteJob(id: string, tenantId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        date: Date;
        status: import(".prisma/client").$Enums.JobStatus;
        address: string;
        notes: string;
        userId: string;
    }>;
}
