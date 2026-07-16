import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { roomValidator, type RoomFormData } from '@/features/rooms/validators/room.validator';

function useRoomForm(onSubmit: (data: RoomFormData) => Promise<void>, defaultValues?: Partial<RoomFormData>) {
    const form = useForm<RoomFormData>({
        resolver: zodResolver(roomValidator),
        defaultValues: {
            name: "",
            capacity: 1,
            location: "",
            ...defaultValues,
        },
    });

    const handleSubmit = async (data: RoomFormData) => {
        await onSubmit(data);
        form.reset();
    };

    return {
        form,
        handleSubmit,
    };
}

export default useRoomForm;