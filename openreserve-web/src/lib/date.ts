export function formatTime(date: Date): string {
    return new Intl.DateTimeFormat('es-ES', {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(date);
}

export function stripTime(date: Date): Date {
    return new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );
}

export function stripSeconds(date: Date): Date {
    const d = new Date(date);
    d.setSeconds(0, 0);
    return d;
}

export function formatDateTime(date: string | Date): string {
    return new Intl.DateTimeFormat('es-ES', {
        dateStyle: 'short',
        timeStyle: 'short',
    }).format(new Date(date));
}

export function formatTimeRange(startTime: Date, endTime: Date): string {
    return `${formatTime(startTime)} - ${formatTime(endTime)}`;
}

export function combineDateTime(date: Date, time: string): Date {
    const [hours, minutes] = time.split(':').map(Number);

    const combinedDate = new Date(date);
    combinedDate.setHours(hours);
    combinedDate.setMinutes(minutes);
    combinedDate.setSeconds(0);
    combinedDate.setMilliseconds(0);

    return combinedDate;
}