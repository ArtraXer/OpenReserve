export interface CreateRoomRequest {
    name: string;
    capacity: number;
    location: string;
};

export type UpdateRoomRequest = Partial<CreateRoomRequest>;