declare enum JobStatus {
    SCHEDULED = "scheduled",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}
export declare class CreateJobDto {
    date: string;
    address: string;
    notes?: string;
}
export declare class UpdateJobDto {
    status?: JobStatus;
    notes?: string;
}
export {};
