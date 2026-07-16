export interface CreateReservationRequest {
    roomId: string;
    startTime: Date;
    endTime: Date;
};

export interface UpdateReservationRequest extends Partial<CreateReservationRequest> { };