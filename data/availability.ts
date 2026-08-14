export type AvailabilityWindow = {
    start: string;
    end: string;
};

export type StaffAvailabilty = {
    id: string;
    name: string;
    availability: {
        [date: string]: AvailabilityWindow[];
    };
};

export const staffAvailability: StaffAvailabilty[] = [
    {
        id: "carter",
        name: "Carter",
        availability: {
            "2026-08-17": [
                { start: "9:00", end: "12:00" },
            ],
            "2026-08-18": [
                { start: "13:00", end: "17:00" },
            ],
            "2026-08-19": [
                { start: "09:00", end: "15:00" },
            ],
        },
    },
    {
        id: "harrison",
        name: "Harrison",
        availability: {
            "2026-08-17": [
                { start: "11:00", end: "14:00" },
            ],
            "2026-08-18": [
                { start: "09:00", end: "13:00" },
            ],
            "2026-08-19": [
                { start: "12:00", end: "17:00" },
            ],
        },
    },
];