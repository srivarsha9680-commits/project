import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { JobsService } from './jobs.service';
import { CreateJobDto, UpdateJobDto } from './dto/job.dto';

@Controller('jobs')
@UseGuards(JwtAuthGuard, RolesGuard)
export class JobsController {
    constructor(private jobsService: JobsService) { }

    @Get()
    async listJobs(@Request() req) {
        return await this.jobsService.listJobs(req.user.tenantId);
    }

    @Get('me/today')
    async getJobsForToday(@Request() req) {
        return await this.jobsService.listJobsForToday(req.user.tenantId);
    }

    @Get(':id')
    async getJob(@Request() req, @Param('id') id: string) {
        return await this.jobsService.getJob(id, req.user.tenantId);
    }

    @Post()
    @Roles('admin')
    async createJob(@Request() req, @Body() createJobDto: CreateJobDto) {
        return await this.jobsService.createJob(req.user.tenantId, createJobDto);
    }

    @Patch(':id')
    async updateJob(
        @Request() req,
        @Param('id') id: string,
        @Body() updateJobDto: UpdateJobDto,
    ) {
        return await this.jobsService.updateJob(id, updateJobDto, req.user.tenantId);
    }

    @Delete(':id')
    @Roles('admin')
    async deleteJob(@Request() req, @Param('id') id: string) {
        return await this.jobsService.deleteJob(id, req.user.tenantId);
    }
}