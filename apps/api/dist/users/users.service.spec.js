"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const users_service_1 = require("./users.service");
const prisma_service_1 = require("../prisma/prisma.service");
describe('UsersService', () => {
    let service;
    let prismaService;
    const mockPrismaService = {
        user: {
            findMany: jest.fn(),
            findUnique: jest.fn(),
            create: jest.fn(),
            delete: jest.fn(),
        },
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                users_service_1.UsersService,
                {
                    provide: prisma_service_1.PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();
        service = module.get(users_service_1.UsersService);
        prismaService = module.get(prisma_service_1.PrismaService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
    describe('listUsers', () => {
        it('should return users for a tenant', async () => {
            const tenantId = 'tenant-id';
            const users = [
                {
                    id: 'user-1',
                    email: 'user1@example.com',
                    name: 'User 1',
                    role: 'admin',
                    tenantId,
                },
                {
                    id: 'user-2',
                    email: 'user2@example.com',
                    name: 'User 2',
                    role: 'cleaner',
                    tenantId,
                },
            ];
            mockPrismaService.user.findMany.mockResolvedValue(users);
            const result = await service.listUsers(tenantId);
            expect(result).toEqual(users);
            expect(mockPrismaService.user.findMany).toHaveBeenCalledWith({
                where: { tenantId },
            });
        });
    });
    describe('getUser', () => {
        it('should return a user by id and tenant', async () => {
            const userId = 'user-id';
            const tenantId = 'tenant-id';
            const user = {
                id: userId,
                email: 'user@example.com',
                name: 'Test User',
                role: 'admin',
                tenantId,
            };
            mockPrismaService.user.findUnique.mockResolvedValue(user);
            const result = await service.getUser(userId, tenantId);
            expect(result).toEqual(user);
            expect(mockPrismaService.user.findUnique).toHaveBeenCalledWith({
                where: { id: userId, tenantId },
            });
        });
        it('should throw error if user not found', async () => {
            mockPrismaService.user.findUnique.mockResolvedValue(null);
            await expect(service.getUser('user-id', 'tenant-id')).rejects.toThrow('User not found');
        });
    });
    describe('createUser', () => {
        it('should create a new user', async () => {
            const tenantId = 'tenant-id';
            const createUserDto = {
                email: 'newuser@example.com',
                password: 'password123',
                name: 'New User',
                role: 'cleaner',
            };
            const createdUser = {
                id: 'new-user-id',
                email: 'newuser@example.com',
                name: 'New User',
                role: 'cleaner',
                tenantId,
            };
            mockPrismaService.user.create.mockResolvedValue(createdUser);
            const result = await service.createUser(tenantId, createUserDto);
            expect(result).toEqual(createdUser);
            expect(mockPrismaService.user.create).toHaveBeenCalledWith({
                data: {
                    email: createUserDto.email,
                    password: expect.any(String),
                    name: createUserDto.name,
                    role: createUserDto.role,
                    tenantId,
                },
            });
        });
    });
    describe('deleteUser', () => {
        it('should delete a user', async () => {
            const userId = 'user-id';
            const tenantId = 'tenant-id';
            const user = {
                id: userId,
                email: 'user@example.com',
                name: 'Test User',
                role: 'admin',
                tenantId,
            };
            mockPrismaService.user.findUnique.mockResolvedValue(user);
            mockPrismaService.user.delete.mockResolvedValue(user);
            const result = await service.deleteUser(userId, tenantId);
            expect(result).toEqual(user);
            expect(mockPrismaService.user.delete).toHaveBeenCalledWith({
                where: { id: userId, tenantId },
            });
        });
        it('should throw error if user not found', async () => {
            mockPrismaService.user.findUnique.mockResolvedValue(null);
            await expect(service.deleteUser('user-id', 'tenant-id')).rejects.toThrow('User not found');
        });
    });
});
//# sourceMappingURL=users.service.spec.js.map