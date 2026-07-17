export function generateTimeSlots(startHour = 8, endHour = 22, interval = 30): string[] {
    const slots: string[] = [];

    for (let hour = startHour; hour <= endHour; hour++) {
        for (let minutes = 0; minutes < 60; minutes += interval) {
            if (hour === endHour && minutes > 0) {
                break;
            }

            slots.push(`${hour.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`);
        }
    }

    return slots;
}