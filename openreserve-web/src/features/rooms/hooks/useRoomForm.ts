import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { roomValidator, type RoomFormData } from '@/features/rooms/validators/room.validator';

function useRoomForm(onSubmit: (data: RoomFormData) => Promise<void>) {
    const form = useForm<RoomFormData>({
        resolver: zodResolver(roomValidator),
        defaultValues: {
            name: "",
            capacity: 1,
            location: "",
        },
    });

    return {
        form,
        onSubmit,
    };
}

export default useRoomForm;