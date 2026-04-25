"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const jwt_1 = require("@nestjs/jwt");
const auth_service_1 = require("./auth.service");
const prisma_service_1 = require("../prisma/prisma.service");
const bcrypt = require("bcrypt");
describe('AuthService', () => {
    let service;
    let prismaService;
    let jwtService;
    const mockPrismaService = {
        tenant: {
            findUnique: jest.fn(),
            create: jest.fn(),
        },
        user: {
            findUnique: jest.fn(),
            create: jest.fn(),
        },
    };
    const mockJwtService = {
        sign: jest.fn(),
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                auth_service_1.AuthService,
                {
                    provide: prisma_service_1.PrismaService,
                    useValue: mockPrismaService,
                },
                {
                    provide: jwt_1.JwtService,
                    useValue: mockJwtService,
                },
            ],
        }).compile();
        service = module.get(auth_service_1.AuthService);
        prismaService = module.get(prisma_service_1.PrismaService);
        jwtService = module.get(jwt_1.JwtService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
    describe('register', () => {
        it('should create a new user and return access token', async () => {
            const registerDto = {
                email: 'test@example.com',
                password: 'password123',
                name: 'Test User',
                tenantDomain: 'testtenant.com',
            };
            const tenant = { id: 'tenant-id', domain: 'testtenant.com' };
            const user = {
                id: 'user-id',
                email: 'test@example.com',
                name: 'Test User',
                role: 'admin',
                tenantId: 'tenant-id',
            };
            mockPrismaService.tenant.findUnique.mockResolvedValue(null);
            mockPrismaService.tenant.create.mockResolvedValue(tenant);
            mockPrismaService.user.create.mockResolvedValue(user);
            mockJwtService.sign.mockReturnValue('jwt-token');
            const result = await service.register(registerDto);
            expect(result).toEqual({
                access_token: 'jwt-token',
                user: {
                    id: 'user-id',
                    email: 'test@example.com',
                    name: 'Test User',
                    role: 'admin',
                },
            });
        });
    });
    describe('login', () => {
        it('should validate user credentials and return access token', async () => {
            const loginDto = {
                email: 'test@example.com',
                password: 'password123',
                tenantDomain: 'testtenant.com',
            };
            const tenant = { id: 'tenant-id', domain: 'testtenant.com' };
            const user = {
                id: 'user-id',
                email: 'test@example.com',
                name: 'Test User',
                role: 'admin',
                tenantId: 'tenant-id',
                password: await bcrypt.hash('password123', 10),
            };
            mockPrismaService.tenant.findUnique.mockResolvedValue(tenant);
            mockPrismaService.user.findUnique.mockResolvedValue(user);
            mockJwtService.sign.mockReturnValue('jwt-token');
            const result = await service.login(loginDto);
            expect(result).toEqual({
                access_token: 'jwt-token',
                user: {
                    id: 'user-id',
                    email: 'test@example.com',
                    name: 'Test User',
                    role: 'admin',
                },
            });
        });
        it('should throw error for invalid credentials', async () => {
            const loginDto = {
                email: 'test@example.com',
                password: 'wrongpassword',
                tenantDomain: 'testtenant.com',
            };
            const tenant = { id: 'tenant-id', domain: 'testtenant.com' };
            const user = {
                id: 'user-id',
                email: 'test@example.com',
                name: 'Test User',
                role: 'admin',
                tenantId: 'tenant-id',
                password: await bcrypt.hash('password123', 10),
            };
            mockPrismaService.tenant.findUnique.mockResolvedValue(tenant);
            mockPrismaService.user.findUnique.mockResolvedValue(user);
            await expect(service.login(loginDto)).rejects.toThrow('Invalid credentials');
        });
    });
});
//# sourceMappingURL=auth.service.spec.js.map