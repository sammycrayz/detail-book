"use client";

import { useState } from "react";
import Image from "next/image";

import { services } from "@/data/services";

import type { Booking } from "@/data/bookings";

import BookingSteps from "@/components/booking/BookingSteps";
import ServiceSelector from "@/components/booking/ServiceSelector";
import VehicleSelector from "@/components/booking/VehicleSelector";
import AddonSelector from "@/components/booking/AddonSelector";
import ScheduleSelector from "@/components/booking/ScheduleSelector";
import Confirmation from "@/components/booking/Confirmation";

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

    const selectedServiceData = services.find(
    (service) => service.id === selectedService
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

    function handleConfirmBooking() {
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
        serviceDuration: selectedServiceData?.duration ?? 0,
        servicePrice: 0,

        addonIds: selectedAddons,
        addonTotal: 0,

        appointmentDate: selectedDate,
        appointmentTime: selectedTime,

        assignedDetailer: null,

        total: 0,

        status: "confirmed",

        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),

        lastModifiedBy: "customer",
    };

    console.log("Booking created:", booking);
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

                    {currentStep === 3 && selectedVehicle && selectedService && (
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

                    {currentStep === 4 && selectedVehicle && selectedService && (
                        <>
                            <ScheduleSelector
                                selectedDate={selectedDate}
                                selectedTime={selectedTime}
                                serviceDuration={selectedServiceData?.duration ?? 0}
                                onDateSelect={setSelectedDate}
                                onTimeSelect={setSelectedTime}
                            />

                            <div className="mt-10 flex itmes-center justify-between">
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

                </div>

            </div>

        </main>
    );
}
