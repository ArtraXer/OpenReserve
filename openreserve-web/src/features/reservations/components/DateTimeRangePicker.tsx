import { useState, useEffect } from 'react';

import { Calendar } from '@/components/ui/calendar';

import TimeSelect from '@/features/reservations/components/TimeSelect';
import { combineDateTime, formatTime, stripTime } from '@/lib/date';

interface DateTimeRangePickerProps {
    startTime?: Date;
    endTime?: Date;

    onStartTimeChange: (date: Date) => void;
    onEndTimeChange: (date: Date) => void;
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

    return (
        <div className="space-y-4">
            <Calendar
                mode="single"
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

            <div className="grid grid-cols-2 gap-4">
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
        </div>
    );
}

export default DateTimeRangePicker;
