import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    login(email: string, password: string, tenantDomain: string): Promise<{
        access_token: string;
        user: {
            id: string;
            email: string;
            role: import(".prisma/client").$Enums.Role;
            tenantId: string;
        };
    }>;
    register(data: {
        email: string;
        password: string;
        name: string;
        tenantDomain: string;
    }): Promise<{
        access_token: string;
        user: {
            id: string;
            email: string;
            role: import(".prisma/client").$Enums.Role;
            tenantId: string;
        };
    }>;
    validateToken(token: string): any;
}
