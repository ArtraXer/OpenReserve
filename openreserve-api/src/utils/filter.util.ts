import { Prisma } from '@prisma/client';
import type { RoomFilters, ReservationFilters, UserFilters } from '../validators/filter.validator.js';

class FilterUtils {

    static buildUserFilters(filters: UserFilters): Prisma.UserWhereInput {
        const where: Prisma.UserWhereInput = {};

        if (filters.name) {
            where.name = { contains: filters.name, mode: 'insensitive' };
        }

        if (filters.email) {
            where.email = { contains: filters.email, mode: 'insensitive' };
        }

        if (filters.role) {
            where.role = filters.role;
        }

        if (filters.status) {
            where.status = filters.status;
        }

        return where;
    }

    static buildRoomFilters(filters: RoomFilters): Prisma.RoomWhereInput {
        const where: Prisma.RoomWhereInput = {};

        if (filters.name) {
            where.name = { contains: filters.name, mode: 'insensitive' };
        }

        if (filters.location) {
            where.location = { contains: filters.location, mode: 'insensitive' };
        }

        if (filters.capacity) {
            where.capacity = filters.capacity;
        }

        return where;
    }

    static buildReservationFilters(filters: ReservationFilters): Prisma.ReservationWhereInput {
        const where: Prisma.ReservationWhereInput = {};

        if (filters.status) {
            where.status = filters.status;
        }

        if (filters.roomId) {
            where.roomId = filters.roomId;
        }

        if (filters.userId) {
            where.userId = filters.userId;
        }

        if (filters.startTime) {
            where.startTime = filters.startTime;
        }

        if (filters.endTime) {
            where.endTime = filters.endTime;
        }

        return where;
    }

    static buildSort(filters: { sortBy: string, order: Prisma.SortOrder }) {
        return {
            [filters.sortBy]: filters.order,
        };
    }
}

export default FilterUtils;