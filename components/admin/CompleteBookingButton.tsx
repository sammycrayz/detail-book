"use client";

import { useState } from "react";

type CompleteBookingButtonProps = {
    bookingId: string;
};

export default function CompleteBookingButton({
    bookingId,
}: CompleteBookingButtonProps) {
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState("");

    async function handleComplete() {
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
                    status: "completed",
                }),
            }
        );

        if (!response.ok) {
            setMessage("Failed to complete booking.");
            setIsSaving(false);
            return;
        }

        setMessage("Booking completed!");
        setIsSaving(false);
    }

    return (
        <div>
            <button
                type="button"
                onClick={handleComplete}
                disabled={isSaving}
                className="rounded-lg bg-green-600 px-5 py-3 font-semibold transition hover:bg-green-500 disabled:opacity-50"
            >
                {isSaving
                    ? "Updating..."
                    : "Mark as Completed"}
            </button>

            {message && (
                <p className="mt-3 text-sm text-zinc-400">
                    {message}
                </p>
            )}
        </div>
    );
}