export interface CreateRoomRequest {
    name: string;
    capacity: number;
    location: string;
};

export interface UpdateRoomRequest extends Partial<CreateRoomRequest> { };