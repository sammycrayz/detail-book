import { staffAvailability } from "./availability";

export function timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(":").map(Number);

    return hours * 60 + minutes;
}

export function minutesToTime(minutes: number): string {
    const hours24 = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    const period = hours24 >= 12 ? "PM": "AM";
    const hours12 = hours24 % 12 || 12;

    return `${hours12}:${remainingMinutes
        .toString()
        .padStart(2, "0")} ${period}`;
}

export function getAvailableTimes(
    date: string,
    duration: number
): string[] {
    const slotInterval = 30;
    const availableTimes: string[] = [];

    for (let time = 0; time < 24 * 60; time += slotInterval) {
        const appointmentStart = time;
        const appointmentEnd = time + duration;

        const staffCanPerform = staffAvailability.some((staff) => {
            const windows = staff.availability[date] ?? [];

            return windows.some((window) => {
                const windowStart = timeToMinutes(window.start);
                const windowEnd = timeToMinutes(window.end);

                return (
                    appointmentStart >= windowStart &&
                    appointmentEnd <= windowEnd
                );
            });
        });

        if (staffCanPerform) {
            availableTimes.push(minutesToTime(appointmentStart));
        }
    }

    return availableTimes;
}