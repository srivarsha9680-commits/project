"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const roles_guard_1 = require("./roles.guard");
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
describe('RolesGuard', () => {
    let guard;
    let reflector;
    const mockReflector = {
        getAllAndOverride: jest.fn(),
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                roles_guard_1.RolesGuard,
                {
                    provide: core_1.Reflector,
                    useValue: mockReflector,
                },
            ],
        }).compile();
        guard = module.get(roles_guard_1.RolesGuard);
        reflector = module.get(core_1.Reflector);
    });
    it('should be defined', () => {
        expect(guard).toBeDefined();
    });
    describe('canActivate', () => {
        let mockContext;
        beforeEach(() => {
            mockContext = {
                getHandler: jest.fn(),
                getClass: jest.fn(),
                switchToHttp: jest.fn().mockReturnValue({
                    getRequest: jest.fn().mockReturnValue({
                        user: { role: 'admin' },
                    }),
                }),
            };
        });
        it('should allow access when no roles are required', () => {
            mockReflector.getAllAndOverride.mockReturnValue(undefined);
            const result = guard.canActivate(mockContext);
            expect(result).toBe(true);
        });
        it('should allow access when user has required role', () => {
            mockReflector.getAllAndOverride.mockReturnValue(['admin']);
            const result = guard.canActivate(mockContext);
            expect(result).toBe(true);
        });
        it('should allow access when user has one of the required roles', () => {
            mockReflector.getAllAndOverride.mockReturnValue(['admin', 'cleaner']);
            const result = guard.canActivate(mockContext);
            expect(result).toBe(true);
        });
        it('should deny access when user does not have required role', () => {
            mockReflector.getAllAndOverride.mockReturnValue(['admin']);
            mockContext.switchToHttp().getRequest.mockReturnValue({
                user: { role: 'cleaner' },
            });
            expect(() => guard.canActivate(mockContext)).toThrow(common_1.ForbiddenException);
        });
        it('should deny access when user is not authenticated', () => {
            mockReflector.getAllAndOverride.mockReturnValue(['admin']);
            mockContext.switchToHttp().getRequest.mockReturnValue({});
            expect(() => guard.canActivate(mockContext)).toThrow(common_1.ForbiddenException);
        });
        it('should deny access when user has no role', () => {
            mockReflector.getAllAndOverride.mockReturnValue(['admin']);
            mockContext.switchToHttp().getRequest.mockReturnValue({
                user: {},
            });
            expect(() => guard.canActivate(mockContext)).toThrow(common_1.ForbiddenException);
        });
    });
});
//# sourceMappingURL=roles.guard.spec.js.map