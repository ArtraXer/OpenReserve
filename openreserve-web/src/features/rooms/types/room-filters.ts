export interface RoomFilters {
    name?: string;
    location?: string;
    capacity?: number;
    page?: number;
    limit?: number;
    sortBy?: 'name' | 'capacity' | 'location' | 'createdAt' | 'updatedAt';
    sortOrder?: 'asc' | 'desc';
}