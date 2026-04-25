declare enum Role {
    ADMIN = "admin",
    CLEANER = "cleaner"
}
export declare class CreateUserDto {
    email: string;
    password: string;
    role?: Role;
}
export declare class UserResponseDto {
    id: string;
    email: string;
    role: string;
    tenantId: string;
    createdAt: Date;
}
export {};
