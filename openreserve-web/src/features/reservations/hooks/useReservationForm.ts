import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { resevationValidator, type ReservationFormData } from '@/features/reservations/validators/reservation.validator';

function useReservationForm(onSubmit: (data: ReservationFormData) => Promise<void>, defaultValues?: Partial<ReservationFormData>) {
    const form = useForm<ReservationFormData>({
        resolver: zodResolver(resevationValidator),
        defaultValues: {
            roomId: "",
            startTime: undefined,
            endTime: undefined,
            ...defaultValues,
        },
    });

    const handleSubmit = async (data: ReservationFormData) => {
        await onSubmit(data);
        form.reset();
    };

    return {
        form,
        handleSubmit,
    };
}

export default useReservationForm;