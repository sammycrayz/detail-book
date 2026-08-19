"use client";

type AddToCalendarButtonProps = {
    bookingId: string;
    date: string;
    time: string;
    service: string;
    vehicle: string;
};

export default function AddToCalendarButton({
    bookingId,
    date,
    time,
    service,
    vehicle,
}: AddToCalendarButtonProps) {
    function handleAddToCalendar() {

        console.log("Calendar values:", {
            date,
            time,
            convertedTime: convertTo24Hour(time),
        });
        
        const start = new Date(`${date}T${convertTo24Hour(time)}:00`);

        const end = new Date(start);
        end.setHours(end.getHours() + 2);

        const formatDate = (date: Date) =>
            date
                .toISOString()
                .replace(/[-:]/g, "")
                .split(".")[0] + "Z";

        const calendarEvent = `
BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:S&R Detailing Appointment
DTSTART:${formatDate(start)}
DTEND:${formatDate(end)}
DESCRIPTION:Service: ${service}\\nVehicle: ${vehicle}\\nBooking ID: ${bookingId}
END:VEVENT
END:VCALENDAR
        `.trim();

        const blob = new Blob([calendarEvent], {
            type: "text/calendar",
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "SR-Detailing-Appointment.ics";

        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    return (
        <button
            type="button"
            onClick={handleAddToCalendar}
            className="rounded-lg border border-blue-700 bg-blue-950/40 px-6 py-3 font-semibold text-blue-400 transition hover:bg-blue-900/50"
        >
            Add to Calendar
        </button>
    );
}

function convertTo24Hour(time: string) {
    const [timePart, modifier] = time.split(" ");

    let hours = Number(timePart.split(":")[0]);
    const minutes = Number(timePart.split(":")[1]);

    if (modifier === "PM" && hours !== 12) {
        hours += 12;
    }

    if (modifier === "AM" && hours === 12) {
        hours = 0;
    }

    return `${hours.toString().padStart(2, "0")}:${minutes}`;
}