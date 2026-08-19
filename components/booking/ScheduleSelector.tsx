import { getAvailableTimes } from "@/data/booking";

type ScheduleSelectorProps = {
    selectedDate: string | null;
    selectedTime: string | null;
    serviceDuration: number;
    onDateSelect: (date: string) => void;
    onTimeSelect: (time: string) => void;
};

const dates = [
    "2026-08-17",
    "2026-08-18",
    "2026-08-19",
];

function formatWeekday(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        weekday: "long",
    });
}

function formatMonthDay(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
    });
}

export default function ScheduleSelector({
    selectedDate,
    selectedTime,
    serviceDuration,
    onDateSelect,
    onTimeSelect,
}: ScheduleSelectorProps) {
    const times = selectedDate
        ? getAvailableTimes(selectedDate, serviceDuration)
        : [];

    return (
        <div>
            <div className="text-center">
                <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
                    Step 4
                </p>

                <h2 className="mt-4 text-3xl font-black">
                    Choose Your Appointment
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
                    Select an available date and time that works best for you.
                </p>
            </div>

            <div className="mt-10">
                <h3 className="text-lg font-bold">
                    Select a Date
                </h3>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {dates.map((date) => {
                        const isSelected = selectedDate === date;

                        return (
                            <button
                                key={date}
                                type="button"
                                onClick={() => onDateSelect(date)}
                                className={`rounded-xl border p-4 text-center transition ${
                                    isSelected
                                        ? "border-blue-500 bg-blue-950/40"
                                        : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"
                                }`}
                            >
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                                    {formatWeekday(date)}
                                </p>

                                <p className="mt-1 text-lg font-bold">
                                    {formatMonthDay(date)}
                                </p>
                            </button>
                        );
                    })}
                </div>
            </div>

            {selectedDate && (
                <div className="mt-10">
                    <h3 className="text-lg font-bold">
                        Select a Time
                    </h3>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {times.map((time) => {
                            const isSelected = selectedTime === time;

                            return (
                                <button
                                    key={time}
                                    type="button"
                                    onClick={() => onTimeSelect(time)}
                                    className={`rounded-xl border p-4 text-center font-semibold transition ${
                                        isSelected
                                            ? "border-blue-500 bg-blue-950/40 text-white"
                                            : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"
                                    }`}
                                >
                                    {time}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}