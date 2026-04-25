import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async createUser(tenantId: string, createUserDto: CreateUserDto) {
        const passwordHash = await bcrypt.hash(createUserDto.password, 12);

        try {
            return await this.prisma.user.create({
                data: {
                    tenantId,
                    email: createUserDto.email,
                    passwordHash,
                    role: createUserDto.role || 'cleaner',
                },
            });
        } catch (error) {
            if (error.code === 'P2002') {
                throw new BadRequestException('User with this email already exists');
            }
            throw error;
        }
    }

    async getUser(id: string, tenantId: string) {
        return await this.prisma.user.findFirst({
            where: { id, tenantId },
            select: {
                id: true,
                email: true,
                role: true,
                tenantId: true,
                createdAt: true,
            },
        });
    }

    async listUsers(tenantId: string) {
        return await this.prisma.user.findMany({
            where: { tenantId },
            select: {
                id: true,
                email: true,
                role: true,
                tenantId: true,
                createdAt: true,
            },
        });
    }

    async deleteUser(id: string, tenantId: string) {
        const user = await this.prisma.user.findFirst({
            where: { id, tenantId },
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return await this.prisma.user.delete({
            where: { id },
        });
    }
}