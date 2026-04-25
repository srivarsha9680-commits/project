import { Controller, Get, Post, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/user.dto';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Get('me')
    async getProfile(@Request() req) {
        return await this.usersService.getUser(req.user.userId, req.user.tenantId);
    }

    @Get()
    async listUsers(@Request() req) {
        return await this.usersService.listUsers(req.user.tenantId);
    }

    @Get(':id')
    async getUser(@Request() req, @Param('id') id: string) {
        return await this.usersService.getUser(id, req.user.tenantId);
    }

    @Post()
    @Roles('admin')
    async createUser(@Request() req, @Body() createUserDto: CreateUserDto) {
        return await this.usersService.createUser(req.user.tenantId, createUserDto);
    }

    @Delete(':id')
    @Roles('admin')
    async deleteUser(@Request() req, @Param('id') id: string) {
        return await this.usersService.deleteUser(id, req.user.tenantId);
    }
}