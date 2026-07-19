import { Controller } from 'react-hook-form';

import { Button } from '@/components/ui/button';

import DateTimeRangePicker from '@/features/reservations/components/DateTimeRangePicker';
import RoomSelect from '@/features/reservations/components/RoomSelect';
import useReservationForm from '@/features/reservations/hooks/useReservationForm';
import { type ReservationFormData } from '@/features/reservations/validators/reservation.validator';
import { Card, CardContent } from '@/components/ui/card';
import { DialogFooter } from '@/components/ui/dialog';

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
        <form className="space-y-6" onSubmit={form.handleSubmit(handleSubmit)}>
            <Controller
                name="roomId"
                control={form.control}
                render={({ field }) => (
                    <>
                        <RoomSelect
                            value={field.value}
                            onChange={field.onChange}
                        />

                        {form.formState.errors.roomId && (
                            <p className="text-destructive text-sm">
                                {form.formState.errors.roomId.message}
                            </p>
                        )}
                    </>
                )}
            />

            <Card>
                <CardContent className="px-6 space-y-4">
                    <div className="mb-6 flex items-center gap-2 border-b pb-4">
                        <div>
                            <h3 className="font-medium">Fechas y horas</h3>
                            <p className="text-sm text-muted-foreground">
                                Selecciona el día y la franja horaria.
                            </p>
                        </div>
                    </div>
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
                </CardContent>
            </Card>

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