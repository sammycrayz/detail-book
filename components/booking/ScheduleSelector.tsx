type ScheduleSelectorProps = {
    selectedDate: string | null;
    selectedTime: string | null;
    onDateSelect: (date: string) => void;
    onTimeSelect: (time: string) => void;
};

const dates = [
    "2026-08-13",
    "2026-08-14",
    "2026-08-15",
    "2026-08-16",
    "2026-08-17",
];

const times = [
    "9:00 AM",
    "9:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
];

export default function ScheduleSelector({
    selectedDate,
    selectedTime,
    onDateSelect,
    onTimeSelect,
}: ScheduleSelectorProps) {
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
                                {date}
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