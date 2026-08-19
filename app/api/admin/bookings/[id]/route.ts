import { NextResponse } from "next/server";

import { supabaseAdmin } from "@/lib/supabase/server";

type RouteParams = {
    params: Promise<{
        id: string;
    }>;
};

export async function PATCH(
    request: Request,
    { params }: RouteParams
) {
    const { id } = await params;

    const body = await request.json();

    const { assignedDetailer, status } = body;

const updates: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
    last_modified_by: "system",
};

if (assignedDetailer !== undefined) {
    updates.assigned_detailer = assignedDetailer;
}

if (status !== undefined) {
    updates.status = status;
}

const { error } = await supabaseAdmin
    .from("bookings")
    .update(updates)
    .eq("id", id);

    if (error) {
    console.error("Booking update failed:", error);

    return NextResponse.json(
        {
            error: error.message,
            details: error.details,
            hint: error.hint,
        },
        {
            status: 500,
        }
    );
}

    return NextResponse.json({
        success: true,
    });
}