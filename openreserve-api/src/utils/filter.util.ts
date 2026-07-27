import { Prisma } from '@prisma/client';
import type { RoomFilters, ReservationFilters, UserFilters } from '../validators/filter.validator.js';

class FilterUtils {

    static buildUserFilters(filters: UserFilters): Prisma.UserWhereInput {
        const where: Prisma.UserWhereInput = {};

        if (filters.name || filters.email) {
            const searchPattern = filters.name || filters.email;
            where.OR = [
                { name: { contains: searchPattern, mode: 'insensitive' } },
                { email: { contains: searchPattern, mode: 'insensitive' } },
            ];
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

        if (filters.startTime || filters.endTime) {
            where.startTime = {};

            if (filters.startTime) {
                where.startTime.gte = new Date(filters.startTime);
            }

            if (filters.endTime) {
                const end = new Date(filters.endTime);
                end.setDate(end.getDate() + 1);

                where.startTime.lt = end;
            }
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