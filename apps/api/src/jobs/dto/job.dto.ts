import { IsEnum, IsOptional, IsString, IsDateString } from 'class-validator';

enum JobStatus {
  SCHEDULED = 'scheduled',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export class CreateJobDto {
  @IsDateString()
  date: string;

  @IsString()
  address: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateJobDto {
  @IsOptional()
  @IsEnum(JobStatus)
  status?: JobStatus;

  @IsOptional()
  @IsString()
  notes?: string;
}