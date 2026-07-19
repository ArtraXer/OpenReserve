import { Controller } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

import DateTimeRangePicker from '@/features/reservations/components/DateTimeRangePicker';
import RoomSelect from '@/features/reservations/components/RoomSelect';
import useReservationForm from '@/features/reservations/hooks/useReservationForm';
import { type ReservationFormData } from '@/features/reservations/validators/reservation.validator';

interface ReservationFormProps {
    onSubmit: (data: ReservationFormData) => Promise<void>;
    defaultValues?: Partial<ReservationFormData>;
    submitLabel?: string;
    onCancel?: () => void;
}

function ReservationForm({ onSubmit, defaultValues, submitLabel = "Reservar", onCancel }: ReservationFormProps) {
    const { form, handleSubmit } = useReservationForm(onSubmit, defaultValues);
    const isSubmitting = form.formState.isSubmitting;

    return (
        <form className="space-y-5" onSubmit={form.handleSubmit(handleSubmit)}>
            <Controller
                name="roomId"
                control={form.control}
                render={({ field }) => (
                    <>
                        <div className="flex-1 space-y-1.5">
                            <Label className="text-xs text-muted-foreground">Sala</Label>
                            <RoomSelect
                                value={field.value}
                                onChange={field.onChange}
                            />

                            {form.formState.errors.roomId && (
                                <p className="text-destructive text-sm">
                                    {form.formState.errors.roomId.message}
                                </p>
                            )}
                        </div>
                    </>
                )}
            />

            <DateTimeRangePicker
                startTime={form.watch("startTime")}
                endTime={form.watch("endTime")}
                onStartTimeChange={(date) => form.setValue("startTime", date, { shouldValidate: true, shouldDirty: true })}
                onEndTimeChange={(date) => form.setValue("endTime", date, { shouldValidate: true, shouldDirty: true })}
            />

            {form.formState.errors.startTime && (
                <p className="text-destructive text-sm">
                    {form.formState.errors.startTime.message}
                </p>
            )}

            {form.formState.errors.endTime && (
                <p className="text-destructive text-sm">
                    {form.formState.errors.endTime.message}
                </p>
            )}

            <DialogFooter className="gap-2">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                >
                    Cancelar
                </Button>

                <Button
                    type="submit"
                    className="ml-auto"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Reservando..." : submitLabel}
                </Button>
            </DialogFooter>
        </form>
    );
}

export default ReservationForm;