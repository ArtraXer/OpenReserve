import { Controller } from 'react-hook-form';

import { Button } from '@/components/ui/button';

import DateTimeRangePicker from '@/features/reservations/components/DateTimeRangePicker';
import RoomSelect from '@/features/reservations/components/RoomSelect';
import useReservationForm from '@/features/reservations/hooks/useReservationForm';
import { type ReservationFormData } from '@/features/reservations/validators/reservation.validator';
import { Card, CardContent } from '@/components/ui/card';
import { DialogFooter } from '@/components/ui/dialog';
import { CalendarDays } from 'lucide-react';

interface ReservationFormProps {
    onSubmit: (data: ReservationFormData) => Promise<void>;
    defaultValues?: Partial<ReservationFormData>;
    submitLabel?: string;
}

function ReservationForm({ onSubmit, defaultValues, submitLabel = "Reservar" }: ReservationFormProps) {
    const { form, handleSubmit } = useReservationForm(onSubmit, defaultValues);
    const isSubmitting = form.formState.isSubmitting;

    return (
        <form className="space-y-8" onSubmit={form.handleSubmit(handleSubmit)}>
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
                <CardContent className="px-6">
                    <div className="mb-6 flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                        <h3 className="font-medium">Fechas y horas</h3>
                    </div>
                    <DateTimeRangePicker
                        startTime={form.watch("startTime")}
                        endTime={form.watch("endTime")}
                        onStartTimeChange={(date) => form.setValue("startTime", date, { shouldValidate: true, shouldDirty: true })}
                        onEndTimeChange={(date) => form.setValue("endTime", date, { shouldValidate: true, shouldDirty: true })}
                    />
                </CardContent>
            </Card>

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
                    onClick={() => form.reset(defaultValues)}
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