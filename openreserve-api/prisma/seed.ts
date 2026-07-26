import { ReservationStatus, Role, UserStatus } from '@prisma/client';
import bcrypt from 'bcrypt';
import prisma from '../src/config/prisma.js';

async function main() {
    // --- Usuario administrador ---
    const passwordHash = await bcrypt.hash("admin123", 12);
    const admin = await prisma.user.upsert({
        where: {
            email: "admin@openreserve.com",
        },
        update: {},
        create: {
            name: "Administrador",
            email: "admin@openreserve.com",
            passwordHash,
            role: Role.ADMIN,
            status: UserStatus.ACTIVE,
        },
    });

    console.log("✅ Usuario administrador creado.");

    // --- Sala de reuniones ---
    const room = await prisma.room.upsert({
        where: {
            name: "Sala principal",
        },
        update: {},
        create: {
            name: "Sala principal",
            capacity: 10,
            location: "Primera planta",
        },
    });

    console.log("✅ Sala de reuniones creada.");

    // --- Reserva ---
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(10, 0, 0, 0);

    const tomorrowEnd = new Date(tomorrow);
    tomorrowEnd.setHours(12, 0, 0, 0);

    const existingReservation = await prisma.reservation.findFirst({
        where: {
            userId: admin.id,
            roomId: room.id,
            startTime: tomorrow,
            endTime: tomorrowEnd,
        },
    });

    if (!existingReservation) {
        await prisma.reservation.create({
            data: {
                userId: admin.id,
                roomId: room.id,
                startTime: tomorrow,
                endTime: tomorrowEnd,
                status: ReservationStatus.CONFIRMED,
            },
        });
    }

    console.log("✅ Reserva creada.");
}

main()
    .catch((error) => {
        console.error("❌ Error en el seed:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });