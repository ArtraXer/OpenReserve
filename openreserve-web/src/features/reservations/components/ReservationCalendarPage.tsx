import { useState } from 'react';
import { toast } from 'sonner';
import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import type { EventClickArg } from '@fullcalendar/core/index.js';
import esLocale from '@fullcalendar/core/locales/es';

import Loader from '@/components/common/Loader';
import PageHeader from '@/components/common/PageHeader';

import { getReservationStatusLabel, ReservationStatus, type Reservation } from '@/types/domain/reservation';

import EditReservationDialog from '@/features/reservations/components/EditReservationDialog';
import type { ReservationFormData } from '@/features/reservations/validators/reservation.validator';
import useReservations from '@/features/reservations/hooks/useReservations';
import { Card, CardContent } from '@/components/ui/card';
import { formatTime } from '@/lib/date';

function ReservationCalendarPage() {
    const { reservations, isLoading, updateReservation } = useReservations();
    const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

    if (isLoading) {
        return <Loader />;
    }

    const handleEventClick = (info: EventClickArg) => {
        const reservation = reservations.find((r) => r.id === info.event.id);
        if (reservation) {
            setSelectedReservation(reservation);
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
                        events={events}
                        eventClick={handleEventClick}
                        eventBorderColor="transparent"
                        eventTextColor="white"
                        slotMinTime="08:00"
                        slotMaxTime="22:00"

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
                                            ${formatTime(reservation.start)} - ${formatTime(reservation.end)}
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
                    />
                </CardContent>
            </Card>


            <EditReservationDialog
                reservation={selectedReservation}
                onOpenChange={() => setSelectedReservation(null)}
                onSubmit={handleUpdateReservation}
            />
        </>
    );
}

export default ReservationCalendarPage;
