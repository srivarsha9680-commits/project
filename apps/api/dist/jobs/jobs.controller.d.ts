import { JobsService } from './jobs.service';
import { CreateJobDto, UpdateJobDto } from './dto/job.dto';
export declare class JobsController {
    private jobsService;
    constructor(jobsService: JobsService);
    listJobs(req: any): Promise<({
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
    getJobsForToday(req: any): Promise<({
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
    getJob(req: any, id: string): Promise<{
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
    createJob(req: any, createJobDto: CreateJobDto): Promise<{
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
    updateJob(req: any, id: string, updateJobDto: UpdateJobDto): Promise<{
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
    deleteJob(req: any, id: string): Promise<{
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
