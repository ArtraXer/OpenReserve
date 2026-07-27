export interface CreateReservationRequest {
    roomId: string;
    startTime: Date;
    endTime: Date;
};

export type UpdateReservationRequest = Partial<CreateReservationRequest>;