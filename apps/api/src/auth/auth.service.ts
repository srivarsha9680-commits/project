import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(email: string, password: string, tenantDomain: string) {
    // Find tenant
    const tenant = await this.prisma.tenant.findUnique({
      where: { domain: tenantDomain },
    });

    if (!tenant) {
      throw new UnauthorizedException('Invalid tenant domain');
    }

    // Find user
    const user = await this.prisma.user.findUnique({
      where: {
        tenantId_email: {
          tenantId: tenant.id,
          email,
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Verify password
    const passwordValid = await bcrypt.compare(password, user.passwordHash);
    if (!passwordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Generate JWT
    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      tenantId: tenant.id,
      role: user.role,
    });

    return {
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        tenantId: tenant.id,
      },
    };
  }

  async register(data: {
    email: string;
    password: string;
    name: string;
    tenantDomain: string;
  }) {
    // Find or create tenant
    let tenant = await this.prisma.tenant.findUnique({
      where: { domain: data.tenantDomain },
    });

    if (!tenant) {
      tenant = await this.prisma.tenant.create({
        data: {
          name: data.name,
          domain: data.tenantDomain,
        },
      });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(data.password, 12);

    // Create user
    const user = await this.prisma.user.create({
      data: {
        tenantId: tenant.id,
        email: data.email,
        passwordHash,
        role: 'admin',
      },
    });

    // Generate JWT
    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      tenantId: tenant.id,
      role: user.role,
    });

    return {
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        tenantId: tenant.id,
      },
    };
  }

  validateToken(token: string) {
    return this.jwtService.verify(token);
  }
}