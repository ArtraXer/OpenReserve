export interface CreateReservationRequest {
    roomId: string;
    startTime: string;
    endTime: string;
};

export interface UpdateReservationRequest extends Partial<CreateReservationRequest> { };