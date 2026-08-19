"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { services } from "@/data/services";
import type { Booking } from "@/data/bookings";

import { supabase } from "@/lib/supabase/client";
import { vehicles } from "@/data/vehicles";
import { addons } from "@/data/addons";

import { formatAppointmentDate } from "@/lib/formatters";

import BookingSteps from "@/components/booking/BookingSteps";
import ServiceSelector from "@/components/booking/ServiceSelector";
import VehicleSelector from "@/components/booking/VehicleSelector";
import AddonSelector from "@/components/booking/AddonSelector";
import ScheduleSelector from "@/components/booking/ScheduleSelector";
import Confirmation from "@/components/booking/Confirmation";
import AddToCalendarButton from "@/components/booking/AddToCalendarButton";

export default function BookPage() {
    const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
    const [selectedService, setSelectedService] = useState<string | null>(null);
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submittedBookingId, setSubmittedBookingId] = useState("");
    const [submittedTotal, setSubmittedTotal] = useState(0);

    const selectedServiceData = services.find(
        (service) => service.id === selectedService
    );

    const selectedVehicleData = vehicles.find(
    (vehicle) => vehicle.id === selectedVehicle
    );

    const selectedAddonNames = selectedAddons.map(
        (addonId) =>
            addons.find((addon) => addon.id === addonId)?.name ??
            addonId
    );

    const toggleAddon = (addonId: string) => {
        setSelectedAddons((current) =>
            current.includes(addonId)
                ? current.filter((id) => id !== addonId)
                : [...current, addonId]
        );
    };

    function handleVehicleSelect(vehicleId: string) {
        setSelectedVehicle(vehicleId);
        setSelectedService(null);
    }

    async function handleConfirmBooking() {
    if (
        !selectedVehicle ||
        !selectedService ||
        !selectedDate ||
        !selectedTime ||
        !firstName.trim() ||
        !lastName.trim() ||
        !email.trim() ||
        !phone.trim()
    ) {
        return;
    }

    const vehicle = vehicles.find(
        (vehicle) => vehicle.id === selectedVehicle
    );

    const service = services.find(
        (service) => service.id === selectedService
    );

    if (!vehicle || !service) {
        return;
    }

    const servicePrice = service.prices[vehicle.priceCategory];

    const selectedAddonData = addons.filter((addon) =>
        selectedAddons.includes(addon.id)
    );

    const addonTotal = selectedAddonData.reduce((total, addon) => {
        if (typeof addon.price === "number") {
            return total + addon.price;
        }

        return total + addon.price.min;
    }, 0);

    const total = servicePrice + addonTotal;

    const booking: Booking = {
        id: `SR-${Date.now()}`,

        customer: {
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim(),
            phone: phone.trim(),
        },

        vehicleId: selectedVehicle,

        serviceId: selectedService,
        serviceDuration: service.duration,
        servicePrice,

        addonIds: selectedAddons,
        addonTotal,

        appointmentDate: selectedDate,
        appointmentTime: selectedTime,

        assignedDetailer: null,

        total,

        status: "confirmed",

        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),

        lastModifiedBy: "customer",
    };

    const { error } = await supabase
        .from("bookings")
        .insert({
            id: booking.id,
            first_name: booking.customer.firstName,
            last_name: booking.customer.lastName,
            email: booking.customer.email,
            phone: booking.customer.phone,
            vehicle_id: booking.vehicleId,
            service_id: booking.serviceId,
            service_duration: booking.serviceDuration,
            service_price: booking.servicePrice,
            addon_ids: booking.addonIds,
            addon_total: booking.addonTotal,
            appointment_date: booking.appointmentDate,
            appointment_time: booking.appointmentTime,
            assigned_detailer: booking.assignedDetailer,
            total: booking.total,
            status: booking.status,
            last_modified_by: booking.lastModifiedBy,
        });

    if (error) {
    console.error("Booking submission failed:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
    });
    return;
}

    console.log("Booking successfully created:", booking);

    setSubmittedBookingId(booking.id);
    setSubmittedTotal(booking.total);
    setIsSubmitted(true);
}

    return (
        <main className="min-h-screen bg-black px-8 py-16">
            <div className="mx-auto max-w-5xl">
                <div className="text-center">
                    <Image
                        src="/brand/S&R Logo Transparent.png"
                        alt="S&R Detailing"
                        width={220}
                        height={220}
                        className="mx-auto"
                    />

                    <h1 className="mt-8 text-5xl font-black">
                        Book Your Detail
                    </h1>

                    <p className="mt-6 text-zinc-400">
                        Complete the steps below to schedule your detailing appointment.
                    </p>
                </div>

                <div className="mt-12">
                    {isSubmitted ? (
                        <div className="mx-auto max-w-2xl text-center">
                            <div className="rounded-2xl border border-blue-900 bg-blue-950/20 p-10">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-700 text-2xl font-black">
                                    ✓
                                </div>

                                <h2 className="mt-6 text-3xl font-black">
                                    Appointment Confirmed!
                                </h2>

                                <p className="mt-4 text-zinc-400">
                                    Thank you, {firstName}! Your detailing appointment has been
                                    successfully scheduled.
                                </p>

                                <p className="mt-3 text-zinc-400">
                                    A confirmation has been sent to{" "}
                                    {email}.
                                </p>

                                <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-950 p-6 text-left">
                                    <h3 className="font-bold">
                                        Booking Summary
                                    </h3>

                                    <div className="mt-4 space-y-2 text-sm text-zinc-400">

                                        <p>
                                            <span className="font-semibold text-zinc-300">
                                                Booking ID:
                                            </span>{" "}
                                            <span className="font-semibold text-zinc-200">
                                                {submittedBookingId}
                                            </span>
                                        </p>

                                        <p>
                                            <span className="font-semibold text-zinc-300">
                                                Date:
                                            </span>{" "}
                                            {selectedDate ? formatAppointmentDate(selectedDate) : ""}
                                        </p>

                                        <p>
                                            <span className="font-semibold text-zinc-300">
                                                Time:
                                            </span>{" "}
                                            <span className="font-semibold text-zinc-200">
                                                {selectedTime}
                                            </span>
                                        </p>

                                        <p>
                                            <span className="font-semibold text-zinc-300">
                                                Service:
                                            </span>{" "}
                                            {selectedServiceData?.name ?? ""}
                                        </p>

                                        <p>
                                            <span className="font-semibold text-zinc-300">
                                                Vehicle:
                                            </span>{" "}
                                            {selectedVehicleData?.name ?? ""}
                                        </p>

                                        <p>
                                            <span className="font-semibold text-zinc-300">
                                                Add-Ons:
                                            </span>{" "}
                                            {selectedAddonNames.length > 0
                                                ? selectedAddonNames.join(", ")
                                                : "None"}
                                        </p>

                                        <p>
                                            <span className="font-semibold text-zinc-300">
                                                Total:
                                            </span>{" "}
                                            <span className="font-semibold text-blue-400">
                                                ${submittedTotal}
                                            </span>
                                        </p>
                                        
                                    </div>
                                </div>

                                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                                        <AddToCalendarButton
                                            bookingId={submittedBookingId}
                                            date={selectedDate ?? ""}
                                            time={selectedTime ?? ""}
                                            service={selectedServiceData?.name ?? ""}
                                            vehicle={selectedVehicleData?.name ?? ""}
                                        />

                                        <Link
                                            href="/contact"
                                            className="rounded-lg border border-zinc-700 px-6 py-3 text-center font-semibold text-zinc-300 transition hover:border-zinc-500 hover:text-white"
                                        >
                                            Contact Us
                                        </Link>

                                        <Link
                                            href="/"
                                            className="rounded-lg bg-blue-700 px-6 py-3 text-center font-semibold text-white transition hover:bg-blue-500"
                                        >
                                            Return Home
                                        </Link>
                                    </div>

                            </div>
                        </div>
                    ) : (
                        <>
                            <BookingSteps currentStep={currentStep} />

                            {currentStep === 1 && (
                                <>
                                    <VehicleSelector
                                        selectedVehicle={selectedVehicle}
                                        onSelect={handleVehicleSelect}
                                    />

                                    <div className="mt-10 flex justify-end">
                                        <button
                                            type="button"
                                            disabled={!selectedVehicle}
                                            onClick={() => setCurrentStep(2)}
                                            className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
                                        >
                                            Continue to Services
                                        </button>
                                    </div>
                                </>
                            )}

                            {currentStep === 2 && selectedVehicle && (
                                <>
                                    <ServiceSelector
                                        selectedVehicle={selectedVehicle}
                                        selectedService={selectedService}
                                        onSelect={setSelectedService}
                                    />

                                    <div className="mt-10 flex items-center justify-between">
                                        <button
                                            type="button"
                                            onClick={() => setCurrentStep(1)}
                                            className="rounded-lg border border-zinc-700 px-6 py-3 font-semibold text-white transition hover:border-zinc-500"
                                        >
                                            Back to Vehicle
                                        </button>

                                        <button
                                            type="button"
                                            disabled={!selectedService}
                                            onClick={() => setCurrentStep(3)}
                                            className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
                                        >
                                            Continue to Add-Ons
                                        </button>
                                    </div>
                                </>
                            )}

                            {currentStep === 3 &&
                                selectedVehicle &&
                                selectedService && (
                                    <>
                                        <AddonSelector
                                            selectedAddons={selectedAddons}
                                            onToggle={toggleAddon}
                                        />

                                        <div className="mt-10 flex items-center justify-between">
                                            <button
                                                type="button"
                                                onClick={() => setCurrentStep(2)}
                                                className="rounded-lg border border-zinc-700 px-6 py-3 font-semibold text-white transition hover:border-zinc-500"
                                            >
                                                Back to Services
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setCurrentStep(4)}
                                                className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
                                            >
                                                Continue to Schedule
                                            </button>
                                        </div>
                                    </>
                                )}

                            {currentStep === 4 &&
                                selectedVehicle &&
                                selectedService && (
                                    <>
                                        <ScheduleSelector
                                            selectedDate={selectedDate}
                                            selectedTime={selectedTime}
                                            serviceDuration={
                                                selectedServiceData?.duration ?? 0
                                            }
                                            onDateSelect={setSelectedDate}
                                            onTimeSelect={setSelectedTime}
                                        />

                                        <div className="mt-10 flex items-center justify-between">
                                            <button
                                                type="button"
                                                onClick={() => setCurrentStep(3)}
                                                className="rounded-lg border border-zinc-700 px-6 py-3 font-semibold text-white transition hover:border-zinc-500"
                                            >
                                                Back to Add-Ons
                                            </button>

                                            <button
                                                type="button"
                                                disabled={!selectedDate || !selectedTime}
                                                onClick={() => setCurrentStep(5)}
                                                className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
                                            >
                                                Continue to Confirmation
                                            </button>
                                        </div>
                                    </>
                                )}

                            {currentStep === 5 &&
                                selectedVehicle &&
                                selectedService &&
                                selectedDate &&
                                selectedTime && (
                                    <>
                                        <Confirmation
                                            selectedVehicle={selectedVehicle}
                                            selectedService={selectedService}
                                            selectedAddons={selectedAddons}
                                            selectedDate={selectedDate}
                                            selectedTime={selectedTime}
                                            firstName={firstName}
                                            lastName={lastName}
                                            email={email}
                                            phone={phone}
                                            onFirstNameChange={setFirstName}
                                            onLastNameChange={setLastName}
                                            onEmailChange={setEmail}
                                            onPhoneChange={setPhone}
                                        />

                                        <div className="mt-10 flex items-center justify-between">
                                            <button
                                                type="button"
                                                onClick={() => setCurrentStep(4)}
                                                className="rounded-lg border border-zinc-700 px-6 py-3 font-semibold text-white transition hover:border-zinc-500"
                                            >
                                                Back to Schedule
                                            </button>

                                            <button
                                                type="button"
                                                disabled={
                                                    !firstName.trim() ||
                                                    !lastName.trim() ||
                                                    !email.trim() ||
                                                    !phone.trim()
                                                }
                                                onClick={handleConfirmBooking}
                                                className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
                                            >
                                                Confirm Appointment
                                            </button>
                                        </div>
                                    </>
                                )}
                        </>
                    )}
                </div>
            </div>
        </main>
    );
}