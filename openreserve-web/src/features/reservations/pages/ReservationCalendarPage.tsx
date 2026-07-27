import { useState } from 'react';
import { toast } from 'sonner';
import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin, { type DateClickArg, type EventResizeDoneArg } from '@fullcalendar/interaction';
import type { EventClickArg, DateSelectArg, EventDropArg } from '@fullcalendar/core/index.js';
import esLocale from '@fullcalendar/core/locales/es';

import Loader from '@/components/common/Loader';
import PageHeader from '@/components/common/PageHeader';

import { getReservationStatusLabel, ReservationStatus, type Reservation } from '@/types/domain/reservation';

import EditReservationDialog from '@/features/reservations/components/EditReservationDialog';
import type { ReservationFormData } from '@/features/reservations/validators/reservation.validator';
import useReservations from '@/features/reservations/hooks/useReservations';
import { Card, CardContent } from '@/components/ui/card';
import { formatTime } from '@/lib/date';
import CreateReservationDialog from '../components/CreateReservationDialog';

function ReservationCalendarPage() {
    const { reservations, isLoading, createReservation, updateReservation } = useReservations();
    const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [defaultValues, setDefaultValues] = useState<Partial<ReservationFormData> | null>(null);

    if (isLoading) {
        return <Loader />;
    }

    const handleEventClick = (info: EventClickArg) => {
        const reservation = reservations.find((r) => r.id === info.event.id);
        if (reservation) {
            setSelectedReservation(reservation);
        }
    };

    const handleDateClick = (info: DateClickArg) => {
        const { start, end } = getDefaultReservationTimes(info.date);

        if (start < new Date()) {
            toast.error("No puedes crear reservas en fechas pasadas.");
            return;
        }

        setDefaultValues({ startTime: start, endTime: end });
        setIsCreateDialogOpen(true);
    };

    const handleDateSelection = (info: DateSelectArg) => {
        // En la vista mensual dejamos que actúe dateClick
        if (info.view.type === "dayGridMonth") {
            return;
        }

        setDefaultValues({ startTime: info.start, endTime: info.end });
        setIsCreateDialogOpen(true);
    };

    const handleEventDrop = async (info: EventDropArg) => {
        const reservation = reservations.find((r) => r.id === info.event.id);
        if (!reservation || !info.event.start || !info.event.end) {
            info.revert();
            return;
        }

        if (info.event.start < new Date()) {
            toast.error("No puedes modificar reservas en fechas pasadas.");
            info.revert();
            return;
        }

        try {
            await updateReservation(reservation.id, {
                roomId: reservation.room.id,
                startTime: info.event.start,
                endTime: info.event.end,
            });

            toast.success('Reserva actualizada correctamente.');
        } catch (error) {
            info.revert();

            if (error instanceof Error) {
                toast.error(error.message);
            }

            throw error;
        }
    };

    const handleEventResize = async (info: EventResizeDoneArg) => {
        const reservation = reservations.find((r) => r.id === info.event.id);

        if (!reservation || !info.event.start || !info.event.end) {
            info.revert();
            return;
        }

        if (info.event.start < new Date()) {
            toast.error("No puedes modificar reservas en fechas pasadas.");
            info.revert();
            return;
        }

        try {
            await updateReservation(reservation.id, {
                roomId: reservation.room.id,
                startTime: info.event.start,
                endTime: info.event.end,
            });

            toast.success('Reserva actualizada correctamente.');
        } catch (error) {
            info.revert();

            if (error instanceof Error) {
                toast.error(error.message);
            }

            throw error;
        }
    };

    const handleCreateReservation = async (data: ReservationFormData) => {
        try {
            await createReservation(data);
            toast.success('Reserva creada correctamente.');
            setIsCreateDialogOpen(false);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }

            throw error;
        }
    };

    const handleUpdateReservation = async (data: ReservationFormData) => {
        if (!selectedReservation) {
            return;
        }

        try {
            await updateReservation(selectedReservation!.id, data);
            toast.success('Reserva actualizada correctamente.');
            setSelectedReservation(null);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }

            throw error;
        }
    };

    const events = reservations.map((reservation) => ({
        id: reservation.id,
        title: reservation.room.name,
        start: reservation.startTime,
        end: reservation.endTime,

        extendedProps: {
            user: reservation.user,
            status: reservation.status,
        },

        backgroundColor:
            reservation.status === ReservationStatus.CONFIRMED ? "#22c55e" :
                reservation.status === ReservationStatus.PENDING ? "#eab308" :
                    "#ef4444",

        borderColor: reservation.status === ReservationStatus.CONFIRMED ? "#22c55e" :
            reservation.status === ReservationStatus.PENDING ? "#eab308" :
                "#ef4444",

    }));

    const getDefaultReservationTimes = (date: Date) => {
        const start = new Date(date);
        const end = new Date(date);

        start.setHours(8, 0, 0, 0);
        end.setHours(9, 0, 0, 0);

        return { start, end };
    };

    return (
        <>
            <PageHeader
                title="Calendario"
                description="Visualiza las reservas en formato calendario."
            />


            <Card>
                <CardContent className="p-6">
                    <FullCalendar
                        plugins={[dayGridPlugin, interactionPlugin, timeGridPlugin]}
                        initialView="dayGridMonth"
                        headerToolbar={{
                            left: 'prev,next today',
                            center: 'title',
                            right: 'dayGridMonth,timeGridWeek,timeGridDay'
                        }}
                        locale={esLocale}
                        expandRows
                        height="auto"
                        eventBorderColor="transparent"
                        eventTextColor="white"
                        nowIndicator
                        scrollTime="08:00"
                        slotMinTime="08:00"
                        slotMaxTime="22:00"
                        slotLabelInterval="00:30:00"

                        eventDidMount={(info) => {
                            const reservation = info.event;

                            tippy(info.el, {
                                content: `
                                    <div style="min-width: 180px">
                                        <div style="font-weight:600; margin-bottom: 6px; font-size:14px">
                                            ${reservation.title}
                                        </div>

                                        <div style="font-weight:600; margin-bottom: 6px; font-size:14px">
                                            ${reservation.extendedProps.user.name}
                                        </div>

                                        <div style="margin-bottom: 4px;">
                                            ${formatTime(reservation.start!)} - ${formatTime(reservation.end!)}
                                        </div>

                                        <div>
                                            ${getReservationStatusLabel(reservation.extendedProps.status)}
                                        </div>

                                        
                                    <div>
                                `,
                                allowHTML: true,
                                theme: "light",
                                animation: "shift-away",
                            });
                        }}

                        events={events}
                        eventClick={handleEventClick}

                        dateClick={handleDateClick}
                        selectable
                        select={handleDateSelection}

                        editable
                        eventDrop={handleEventDrop}

                        eventResize={handleEventResize}
                    />
                </CardContent>
            </Card>

            <CreateReservationDialog
                open={isCreateDialogOpen}
                onOpenChange={(open) => {
                    setIsCreateDialogOpen(open);

                    if (!open) {
                        setDefaultValues(null);
                    }
                }}
                onSubmit={handleCreateReservation}
                defaultValues={defaultValues ?? undefined}
            />

            <EditReservationDialog
                reservation={selectedReservation}
                onOpenChange={() => setSelectedReservation(null)}
                onSubmit={handleUpdateReservation}
            />
        </>
    );
}

export default ReservationCalendarPage;
