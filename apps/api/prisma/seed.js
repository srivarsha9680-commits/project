"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting seed...');
    const demoTenant = await prisma.tenant.upsert({
        where: { domain: 'demo.cleaneros.local' },
        update: {},
        create: {
            name: 'Demo Tenant',
            domain: 'demo.cleaneros.local',
        },
    });
    const adminPassword = await bcrypt.hash('Demo123!', 12);
    await prisma.user.upsert({
        where: {
            tenantId_email: {
                tenantId: demoTenant.id,
                email: 'admin@demo.local'
            }
        },
        update: {},
        create: {
            tenantId: demoTenant.id,
            email: 'admin@demo.local',
            passwordHash: adminPassword,
            role: client_1.Role.admin,
        },
    });
    const cleanerPassword = await bcrypt.hash('Cleaner456!', 12);
    const cleaner = await prisma.user.upsert({
        where: {
            tenantId_email: {
                tenantId: demoTenant.id,
                email: 'cleaner@demo.local'
            }
        },
        update: {},
        create: {
            tenantId: demoTenant.id,
            email: 'cleaner@demo.local',
            passwordHash: cleanerPassword,
            role: client_1.Role.cleaner,
        },
    });
    const defaultItems = [
        'Vacuum all carpets',
        'Clean bathrooms (toilet, sink, shower)',
        'Wipe kitchen counters and appliances',
        'Empty all trash bins',
        'Mop hard floors',
        'Dust surfaces and fixtures',
    ];
    for (const text of defaultItems) {
        await prisma.checklistItem.upsert({
            where: {
                tenantId_text: {
                    tenantId: demoTenant.id,
                    text
                }
            },
            update: {},
            create: {
                tenantId: demoTenant.id,
                text,
                isDefault: true,
            },
        });
    }
    const today = new Date();
    today.setHours(9, 0, 0, 0);
    const sampleJob = await prisma.job.create({
        data: {
            tenantId: demoTenant.id,
            date: today,
            status: 'scheduled',
            address: '123 Demo Street, Test City, TC 12345',
            checklist: {
                create: (await prisma.checklistItem.findMany({
                    where: { tenantId: demoTenant.id, isDefault: true },
                    select: { id: true }
                })).map(item => ({
                    item: { connect: { id: item.id } }
                }))
            },
            cleaners: {
                create: {
                    user: { connect: { id: cleaner.id } }
                }
            }
        },
    });
    console.log('✅ Seed completed:');
    console.log(`   Tenant: ${demoTenant.domain}`);
    console.log(`   Admin: admin@demo.local / Demo123!`);
    console.log(`   Cleaner: cleaner@demo.local / Cleaner456!`);
    console.log(`   Sample Job ID: ${sampleJob.id}`);
}
main()
    .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map