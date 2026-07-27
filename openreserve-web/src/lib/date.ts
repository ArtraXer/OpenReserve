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

export function isToday(date: Date): boolean {
    return stripTime(date).getTime() === stripTime(new Date()).getTime();
}


function isTomorrow(date: Date): boolean {
    const tomorrow = stripTime(new Date());
    tomorrow.setDate(tomorrow.getDate() + 1);

    return stripTime(date).getTime() === tomorrow.getTime();
}

export function formatRelativeTime(date: Date): string {
    if (isToday(date)) {
        return "Hoy";
    }

    if (isTomorrow(date)) {
        return "Mañana";
    }

    return new Intl.DateTimeFormat('es-ES', {
        day: 'numeric',
        month: 'short',
    }).format(date);
}

export function formatRelativeDateTime(date: Date | string): string {
    const value = new Date(date);

    const now = new Date();

    const diff = now.getTime() - value.getTime();

    const minutes = Math.floor(diff / 1000 / 60);

    if (minutes < 1) {
        return "Hace unos segundos";
    }

    if (minutes < 60) {
        return `Hace ${minutes} minutos`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
        return `Hace ${hours} horas`;
    }

    return new Intl.DateTimeFormat('es-ES', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
    }).format(value);
}