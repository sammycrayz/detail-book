export type BookingStatus =
    | "confirmed"
    | "cancelled"
    | "completed";

export type Booking = {
    id: string;

    customer: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    };

    vehicleId: string;

    serviceId: string;
    serviceDuration: number;
    servicePrice: number;

    addonIds: string[];
    addonTotal: number;

    appointmentDate: string;
    appointmentTime: string;

    assignedDetailer: "carter" | "harrison" | null;

    total: number;

    status: BookingStatus;

    createdAt: string;
    updatedAt: string;

    lastModifiedBy:
        | "customer"
        | "carter"
        | "harrison"
        | "system";
};