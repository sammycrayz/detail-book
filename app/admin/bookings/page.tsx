import Link from "next/link";

import { supabaseAdmin } from "@/lib/supabase/server";

import { vehicles } from "@/data/vehicles";
import { services } from "@/data/services";
import { addons } from "@/data/addons";

export default async function AdminBookingsPage() {
    const { data: bookings, error } = await supabaseAdmin
        .from("bookings")
        .select("*")
        .order("appointment_date", { ascending: true });

    const getVehicleName = (vehicleId: string) => {
        return (
            vehicles.find((vehicle) => vehicle.id === vehicleId)?.name ??
            vehicleId
        );
    };

    const getServiceName = (serviceId: string) => {
        return (
            services.find((service) => service.id === serviceId)?.name ??
            serviceId
        );
    };

    const getAddonNames = (addonIds: string[]) => {
        return addonIds
            .map(
                (addonId) =>
                    addons.find((addon) => addon.id === addonId)?.name ??
                    addonId
            )
            .join(", ");
    };

    const formatAppointmentDate = (date: string) => {
        return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        });
    };

    if (error) {
        return (
            <main className="min-h-screen bg-black px-8 py-12 text-white">
                <div className="mx-auto max-w-7xl">
                    <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
                        S&R Detailing
                    </p>

                    <h1 className="mt-3 text-4xl font-black">
                        Bookings
                    </h1>

                    <div className="mt-10 rounded-xl border border-red-900 bg-red-950/20 p-6">
                        <h2 className="font-bold text-red-400">
                            Unable to load bookings
                        </h2>

                        <p className="mt-2 text-sm text-zinc-400">
                            Please try again or check the database connection.
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    const totalBookings = bookings.length;

    const confirmedBookings = bookings.filter(
        (booking) => booking.status === "confirmed"
    ).length;

    const completedBookings = bookings.filter(
        (booking) => booking.status === "completed"
    ).length;

    const cancelledBookings = bookings.filter(
        (booking) => booking.status === "cancelled"
    ).length;

    return (
        <main className="min-h-screen bg-black px-8 py-12 text-white">
            <div className="mx-auto max-w-7xl">
                <div>
                    <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
                        S&R Detailing
                    </p>

                    <h1 className="mt-3 text-4xl font-black">
                        Bookings
                    </h1>

                    <p className="mt-3 text-zinc-400">
                        View and manage customer appointments.
                    </p>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
                        <p className="text-sm text-zinc-500">
                            Total Bookings
                        </p>

                        <p className="mt-2 text-3xl font-black">
                            {totalBookings}
                        </p>
                    </div>

                    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
                        <p className="text-sm text-zinc-500">
                            Confirmed
                        </p>

                        <p className="mt-2 text-3xl font-black">
                            {confirmedBookings}
                        </p>
                    </div>

                    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
                        <p className="text-sm text-zinc-500">
                            Completed
                        </p>

                        <p className="mt-2 text-3xl font-black">
                            {completedBookings}
                        </p>
                    </div>

                    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
                        <p className="text-sm text-zinc-500">
                            Cancelled
                        </p>

                        <p className="mt-2 text-3xl font-black">
                            {cancelledBookings}
                        </p>
                    </div>
                </div>

                <div className="mt-10 rounded-xl border border-zinc-800 bg-zinc-950">
                    <div className="border-b border-zinc-800 p-6">
                        <div>
                            <h2 className="text-xl font-bold">
                                Appointments
                            </h2>

                            <p className="mt-1 text-sm text-zinc-500">
                                Customer bookings will appear here.
                            </p>
                        </div>
                    </div>

                    <div className="divide-y divide-zinc-800">
                        {bookings.length > 0 ? (
                            bookings.map((booking) => (
                                <Link
                                    key={booking.id}
                                    href={`/admin/bookings/${booking.id}`}
                                    className="block p-6 transition hover:bg-zinc-900/50"
                                >
                                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-3">
                                                <h3 className="text-lg font-bold">
                                                    {booking.first_name}{" "}
                                                    {booking.last_name}
                                                </h3>

                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                                                        booking.status ===
                                                        "confirmed"
                                                            ? "bg-blue-950 text-blue-400"
                                                            : booking.status ===
                                                              "completed"
                                                            ? "bg-green-950 text-green-400"
                                                            : "bg-red-950 text-red-400"
                                                    }`}
                                                >
                                                    {booking.status}
                                                </span>
                                            </div>

                                            <div className="mt-3 space-y-1 text-sm text-zinc-400">
                                                <p>
                                                    {booking.email}
                                                </p>

                                                <p>
                                                    {booking.phone}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2 lg:min-w-105 lg:grid-cols-3">
                                            <div>
                                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                                    Appointment
                                                </p>

                                                <p className="mt-1 text-sm font-semibold text-zinc-300">
                                                    {formatAppointmentDate(
                                                        booking.appointment_date
                                                    )}
                                                </p>

                                                <p className="mt-1 text-sm font-semibold text-zinc-300">
                                                    {booking.appointment_time}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                                    Service
                                                </p>

                                                <p className="mt-1 text-sm font-semibold text-zinc-300">
                                                    {getServiceName(
                                                        booking.service_id
                                                    )}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                                    Vehicle
                                                </p>

                                                <p className="mt-1 text-sm font-semibold text-zinc-300">
                                                    {getVehicleName(
                                                        booking.vehicle_id
                                                    )}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                                    Add-Ons
                                                </p>

                                                <p className="mt-1 text-sm font-semibold text-zinc-300">
                                                    {booking.addon_ids?.length
                                                        ? getAddonNames(
                                                              booking.addon_ids
                                                          )
                                                        : "None"}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                                    Total
                                                </p>

                                                <p className="mt-1 text-lg font-black text-blue-400">
                                                    ${booking.total}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="p-10 text-center">
                                <h3 className="text-lg font-bold">
                                    No bookings to display
                                </h3>

                                <p className="mt-2 text-sm text-zinc-500">
                                    Customer appointments will appear here once
                                    they are submitted.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}