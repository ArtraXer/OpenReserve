import { Role } from '@prisma/client';
import bcrypt from 'bcrypt';
import prisma from '../src/config/prisma.js';

async function main() {
    const passwordHash = await bcrypt.hash("admin123", 12);
    await prisma.user.upsert({
        where: {
            email: "admin@openreserve.com",
        },
        update: {},
        create: {
            name: "Administrador",
            email: "admin@openreserve.com",
            passwordHash,
            role: Role.ADMIN,
        },
    });

    console.log("✅ Usuario administrador creado.");
}

main()
    .catch((error) => {
        console.error("❌ Error al crear el usuario administrador:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });