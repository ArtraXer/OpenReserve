import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import useRoomForm from '@/features/rooms/hooks/useRoomForm';
import { type RoomFormData } from '@/features/rooms/validators/room.validator';

interface RoomFormProps {
    onSubmit: (data: RoomFormData) => Promise<void>;
}

function RoomForm({ onSubmit }: RoomFormProps) {
    const { form, onSubmit: handleSubmit } = useRoomForm(onSubmit);

    return (
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <Input
                placeholder="Nombre de la sala"
                {...form.register("name")}
            />

            <Input
                type="number"
                placeholder="Capacidad"
                {...form.register("capacity", {
                    valueAsNumber: true,
                })}
            />

            <Input
                placeholder="Ubicación"
                {...form.register("location")}
            />

            <Button
                type="submit"
                className="w-full"
            >
                Crear sala
            </Button>
        </form>
    );
}

export default RoomForm;