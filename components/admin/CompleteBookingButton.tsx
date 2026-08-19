"use client";

import { useState } from "react";

type CompleteBookingButtonProps = {
    bookingId: string;
    status: string;
};

export default function CompleteBookingButton({
    bookingId,
    status,
}: CompleteBookingButtonProps) {
    
    const [isSaving, setIsSaving] = useState(false);

    if (status === "completed") {
    return null;
}

    async function handleComplete() {
        setIsSaving(true);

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
            setIsSaving(false);
            return;
        }

        window.location.reload();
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
        </div>
    );
}