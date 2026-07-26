import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import useRoomForm from '@/features/rooms/hooks/useRoomForm';

import { type RoomFormData } from '@/features/rooms/validators/room.validator';

interface RoomFormProps {
    onSubmit: (data: RoomFormData) => Promise<void>;
    defaultValues?: Partial<RoomFormData>;
    submitLabel?: string;
}

function RoomForm({ onSubmit, defaultValues, submitLabel = "Crear sala", }: RoomFormProps) {
    const { form, handleSubmit } = useRoomForm(onSubmit, defaultValues);
    const isSubmitting = form.formState.isSubmitting;

    return (
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <Input
                placeholder="Nombre de la sala"
                {...form.register("name")}
            />

            {form.formState.errors.name && (
                <p className="text-red-500 text-sm">
                    {form.formState.errors.name.message}
                </p>
            )}

            <Input
                type="number"
                placeholder="Capacidad"
                {...form.register("capacity", {
                    valueAsNumber: true,
                })}
            />

            {form.formState.errors.capacity && (
                <p className="text-red-500 text-sm">
                    {form.formState.errors.capacity.message}
                </p>
            )}

            <Input
                placeholder="Ubicación"
                {...form.register("location")}
            />

            {form.formState.errors.location && (
                <p className="text-red-500 text-sm">
                    {form.formState.errors.location.message}
                </p>
            )}

            <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Guardando..." : submitLabel}
            </Button>
        </form>
    );
}

export default RoomForm;