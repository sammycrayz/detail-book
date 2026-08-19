import Link from "next/link";
import { notFound } from "next/navigation";

import { supabaseAdmin } from "@/lib/supabase/server";

import { vehicles } from "@/data/vehicles";
import { services } from "@/data/services";
import { addons } from "@/data/addons";

import BookingActions from "@/components/admin/BookingActions";

type BookingDetailPageProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function BookingDetailPage({
    params,
}: BookingDetailPageProps) {
    const { id } = await params;

    const { data: booking, error } = await supabaseAdmin
        .from("bookings")
        .select("*")
        .eq("id", id)
        .single();

    if (error || !booking) {
        notFound();
    }

    const vehicleName =
        vehicles.find((vehicle) => vehicle.id === booking.vehicle_id)?.name ??
        booking.vehicle_id;

    const service = services.find(
        (service) => service.id === booking.service_id
    );

    const addonNames = booking.addon_ids?.length
        ? booking.addon_ids.map(
              (addonId: string) =>
                  addons.find((addon) => addon.id === addonId)?.name ??
                  addonId
          )
        : [];

    const formattedDate = new Date(
        `${booking.appointment_date}T00:00:00`
    ).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    return (
        <main className="min-h-screen bg-black px-6 py-10 text-white md:px-8 md:py-12">
            <div className="mx-auto max-w-6xl">
                <Link
                    href="/admin/bookings"
                    className="inline-flex items-center text-sm font-semibold text-zinc-400 transition hover:text-white"
                >
                    ← Back to Bookings
                </Link>

                <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
                            Booking Details
                        </p>

                        <h1 className="mt-3 text-4xl font-black">
                            {booking.first_name} {booking.last_name}
                        </h1>

                        <p className="mt-2 text-sm text-zinc-500">
                            Booking #{booking.id}
                        </p>
                    </div>

                    <span
                        className={`w-fit rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wide ${
                            booking.status === "confirmed"
                                ? "bg-blue-950 text-blue-400"
                                : booking.status === "completed"
                                ? "bg-green-950 text-green-400"
                                : "bg-red-950 text-red-400"
                        }`}
                    >
                        {booking.status}
                    </span>
                </div>

                <div className="mt-10 grid gap-6 lg:grid-cols-3">
                    <section className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 lg:col-span-2">
                        <h2 className="text-xl font-bold">
                            Appointment
                        </h2>

                        <div className="mt-6 grid gap-6 sm:grid-cols-2">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                    Date
                                </p>

                                <p className="mt-2 font-semibold text-zinc-200">
                                    {formattedDate}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                    Time
                                </p>

                                <p className="mt-2 font-semibold text-zinc-200">
                                    {booking.appointment_time}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                    Service
                                </p>

                                <p className="mt-2 font-semibold text-zinc-200">
                                    {service?.name ?? booking.service_id}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                    Vehicle
                                </p>

                                <p className="mt-2 font-semibold text-zinc-200">
                                    {vehicleName}
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
                        <h2 className="text-xl font-bold">
                            Customer
                        </h2>

                <section className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
                        <h2 className="text-xl font-bold">
                            Detailer
                        </h2>

                    <div className="mt-6">
                        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                            Assigned Detailer
                        </p>

                        <p className="mt-2 font-semibold text-zinc-200">
                            {booking.assigned_detailer
                                ? booking.assigned_detailer.charAt(0).toUpperCase() +
                                    booking.assigned_detailer.slice(1)
                                : "Unassigned"}
                        </p>
                    </div>
                </section>    

                        <div className="mt-6 space-y-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                    Name
                                </p>

                                <p className="mt-2 font-semibold text-zinc-200">
                                    {booking.first_name} {booking.last_name}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                    Email
                                </p>

                                <p className="mt-2 break-all text-sm text-zinc-300">
                                    {booking.email}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                                    Phone
                                </p>

                                <p className="mt-2 text-sm text-zinc-300">
                                    {booking.phone}
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 lg:col-span-2">
                        <h2 className="text-xl font-bold">
                            Add-Ons
                        </h2>

                        {addonNames.length > 0 ? (
                            <div className="mt-6 space-y-3">
                                {addonNames.map((addonName: string) => (
                                    <div
                                        key={addonName}
                                        className="rounded-lg border border-zinc-800 bg-black p-4"
                                    >
                                        <p className="font-semibold text-zinc-200">
                                            {addonName}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="mt-6 text-sm text-zinc-500">
                                No add-ons selected.
                            </p>
                        )}
                    </section>

                    <section className="rounded-xl border border-blue-900/50 bg-blue-950/20 p-6">
                        <p className="text-xs font-semibold uppercase tracking-wide text-blue-400">
                            Booking Total
                        </p>

                        <p className="mt-3 text-4xl font-black text-white">
                            ${booking.total}
                        </p>
                    </section>

                    <BookingActions
                        bookingId={booking.id}
                        currentDetailer={booking.assigned_detailer}
                        status={booking.status}
                    />

                </div>
            </div>
        </main>
    );
}