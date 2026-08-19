"use client";

import { useState } from "react";

import CompleteBookingButton from "@/components/admin/CompleteBookingButton";

type BookingActionsProps = {
    bookingId: string;
    currentDetailer: "carter" | "harrison" | null;
    status: string;
};

export default function BookingActions({
    bookingId,
    currentDetailer,
    status,
}: BookingActionsProps) {
    const [detailer, setDetailer] = useState(
        currentDetailer ?? ""
    );

    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState("");

    async function handleSave() {
        setIsSaving(true);
        setMessage("");

        const response = await fetch(
            `/api/admin/bookings/${bookingId}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    assignedDetailer:
                        detailer === "" ? null : detailer,
                }),
            }
        );

        if (!response.ok) {
            setMessage("Failed to update booking.");
            setIsSaving(false);
            return;
        }

        setMessage("Saved!");
        setIsSaving(false);
    }

    return (
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="text-xl font-bold">
                Admin Actions
            </h2>

            <div className="mt-6">
                <label className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                    Assigned Detailer
                </label>

                <select
                    value={detailer}
                    onChange={(event) =>
                        setDetailer(event.target.value as
                            | "carter"
                            | "harrison"
                            | "")
                    }
                    className="mt-3 w-full rounded-lg border border-zinc-800 bg-black px-4 py-3 text-white"
                >
                    <option value="">
                        Unassigned
                    </option>

                    <option value="carter">
                        Carter
                    </option>

                    <option value="harrison">
                        Harrison
                    </option>
                </select>
            </div>

            <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="mt-6 w-full rounded-lg border border-green-700 bg-green-950/40 px-5 py-3 font-semibold text-green-400 transition hover:bg-green-900/50 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isSaving ? "Saving..." : "Save Assignment"}
            </button>

            <div className="mt-3">
                <CompleteBookingButton
                    bookingId={bookingId}
                    status={status}
                />
            </div>

            {message && (
                <p className="mt-4 text-sm text-zinc-400">
                    {message}
                </p>
            )}
        </div>
    );
}