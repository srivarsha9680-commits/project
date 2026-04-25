import { UsersService } from './users.service';
import { CreateUserDto } from './dto/user.dto';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getProfile(req: any): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        email: string;
        role: import(".prisma/client").$Enums.Role;
    }>;
    listUsers(req: any): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        email: string;
        role: import(".prisma/client").$Enums.Role;
    }[]>;
    getUser(req: any, id: string): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        email: string;
        role: import(".prisma/client").$Enums.Role;
    }>;
    createUser(req: any, createUserDto: CreateUserDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        email: string;
        passwordHash: string;
        role: import(".prisma/client").$Enums.Role;
    }>;
    deleteUser(req: any, id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        email: string;
        passwordHash: string;
        role: import(".prisma/client").$Enums.Role;
    }>;
}
