import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/user.dto';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    createUser(tenantId: string, createUserDto: CreateUserDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        email: string;
        passwordHash: string;
        role: import(".prisma/client").$Enums.Role;
    }>;
    getUser(id: string, tenantId: string): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        email: string;
        role: import(".prisma/client").$Enums.Role;
    }>;
    listUsers(tenantId: string): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        email: string;
        role: import(".prisma/client").$Enums.Role;
    }[]>;
    deleteUser(id: string, tenantId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        email: string;
        passwordHash: string;
        role: import(".prisma/client").$Enums.Role;
    }>;
}
