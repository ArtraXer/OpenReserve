import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

import { Calendar } from '@/components/ui/calendar';
import { Label } from '@/components/ui/label';

import TimeSelect from '@/features/reservations/components/TimeSelect';

import { combineDateTime, formatTime, stripTime } from '@/lib/date';

interface DateTimeRangePickerProps {
    startTime?: Date;
    endTime?: Date;

    onStartTimeChange: (date: Date) => void;
    onEndTimeChange: (date: Date) => void;
}

function getDurationLabel(start: string, end: string) {
    if (!start || !end) return null;

    const [startHour, startMinute] = start.split(":").map(Number);
    const [endHour, endMinute] = end.split(":").map(Number);

    const minutes = (endHour * 60 + endMinute) - (startHour * 60 + startMinute);

    if (minutes <= 0) return null;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return remainingMinutes === 0 ? `${hours}h` : `${hours}h ${remainingMinutes}min`;
}

function DateTimeRangePicker({ startTime, endTime, onStartTimeChange, onEndTimeChange }: DateTimeRangePickerProps) {
    const [selectedDate, setSelectedDate] = useState<Date>();
    const [selectedStartTime, setSelectedStartTime] = useState("");
    const [selectedEndTime, setSelectedEndTime] = useState("");

    useEffect(() => {
        if (startTime) {
            setSelectedDate(stripTime(startTime));
            setSelectedStartTime(formatTime(startTime));
        }

        if (endTime) {
            setSelectedEndTime(formatTime(endTime));
        }
    }, [startTime, endTime]);

    const duration = getDurationLabel(selectedStartTime, selectedEndTime);

    return (
        <div className="space-y-4">
            <Calendar
                mode="single"
                className="w-full"
                selected={selectedDate}
                onSelect={(date) => {
                    if (!date) return;

                    setSelectedDate(date);

                    if (selectedStartTime) {
                        onStartTimeChange(combineDateTime(date, selectedStartTime));
                    }

                    if (selectedEndTime) {
                        onEndTimeChange(combineDateTime(date, selectedEndTime));
                    }
                }}
                disabled={(date) => stripTime(date) < stripTime(new Date())}
            />

            <div className="flex items-center gap-3 rounded-lg border p-3">
                <div className="flex-1 space-y-1.5">
                    <Label className="text-xs text-muted-foreground">Hora de inicio</Label>
                    <TimeSelect
                        value={selectedStartTime}
                        onChange={(time) => {
                            setSelectedStartTime(time);

                            if (selectedDate) {
                                onStartTimeChange(combineDateTime(selectedDate, time));
                            }
                        }}
                        placeholder="Hora de inicio"
                    />
                </div>

                <ArrowRight className="mt-4 h-4 w-4 shrink-0 text-muted-foreground" />

                <div className="flex-1 space-y-1.5">
                    <Label className="text-xs text-muted-foreground">Hora de fin</Label>
                    <TimeSelect
                        value={selectedEndTime}
                        onChange={(time) => {
                            setSelectedEndTime(time);

                            if (selectedDate) {
                                onEndTimeChange(combineDateTime(selectedDate, time));
                            }
                        }}
                        placeholder="Hora de fin"
                    />
                </div>

                {duration && (
                    <span className="mt-4 shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                        {duration}
                    </span>
                )}
            </div>
        </div>
    );
}

export default DateTimeRangePicker;
