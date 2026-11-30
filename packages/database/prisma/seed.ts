import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';
import * as crypto from 'crypto';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding initial system roles...');

  const roles = [
    { name: 'GUEST', description: 'Standard consumer traveler searching, exploring, and inquiring about stays' },
    { name: 'HOST', description: 'Verified accommodation owner managing listings, calendars, and guest bookings' },
    { name: 'SUPER_ADMIN', description: 'Platform administrator with full moderation, review, and governance authority' },
  ];

  for (const role of roles) {
    const existing = await prisma.role.findUnique({
      where: { name: role.name },
    });

    if (!existing) {
      await prisma.role.create({
        data: role,
      });
      console.log(`Created role: ${role.name}`);
    } else {
      console.log(`Role already exists: ${role.name}`);
    }
  }

  // Seed Super Admin credentials (Email: admin@experiencestays.com, Password: Girish@123)
  console.log('Seeding Super Admin user...');
  const superAdminRole = await prisma.role.findUnique({
    where: { name: 'SUPER_ADMIN' },
  });

  if (!superAdminRole) {
    throw new Error('SUPER_ADMIN role not found');
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@experiencestays.com';
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    let adminPassword = process.env.SEED_ADMIN_PASSWORD;
    if (!adminPassword) {
      if (process.env.NODE_ENV === 'production') {
        throw new Error('SEED_ADMIN_PASSWORD must be set in production before running seed.');
      }
      adminPassword = crypto.randomBytes(16).toString('base64url');
      console.warn(
        `[Seed] SEED_ADMIN_PASSWORD not set. Generated one-time dev password for ${adminEmail}: ${adminPassword}`,
      );
    }

    const passwordHash = await argon2.hash(adminPassword, {
      type: argon2.argon2id,
      memoryCost: 65536,
      timeCost: 3,
      parallelism: 4,
    });

    const adminUser = await prisma.user.create({
      data: {
        email: adminEmail,
        passwordHash,
        firstName: 'Super',
        lastName: 'Admin',
        isEmailVerified: true,
        roles: {
          create: {
            roleId: superAdminRole.id,
          },
        },
      },
    });
    console.log(`Created Super Admin user: ${adminUser.email} (ID: ${adminUser.id})`);
  } else {
    // Ensure Super Admin has the SUPER_ADMIN role
    const hasRole = await prisma.userRole.findUnique({
      where: {
        userId_roleId: {
          userId: existingAdmin.id,
          roleId: superAdminRole.id,
        },
      },
    });

    if (!hasRole) {
      const seedPassword = process.env.SEED_ADMIN_PASSWORD;
      const isPasswordVerified = seedPassword
        ? await argon2.verify(existingAdmin.passwordHash, seedPassword).catch(() => false)
        : false;

      if (!isPasswordVerified) {
        throw new Error(
          `Refusing to grant SUPER_ADMIN to existing account ${adminEmail}: SEED_ADMIN_PASSWORD is missing or does not match the existing account password.`,
        );
      }

      await prisma.userRole.create({
        data: {
          userId: existingAdmin.id,
          roleId: superAdminRole.id,
        },
      });
      console.log('Assigned SUPER_ADMIN role to verified existing admin user.');
    } else {
      console.log('Super Admin user and role already active.');
    }
  }

  console.log('Database seeding completed successfully.');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
