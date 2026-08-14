import { services } from "@/data/services";
import { vehicles } from "@/data/vehicles";
import { addons } from "@/data/addons";

type ConfirmationProps = {
    selectedVehicle: string;
    selectedService: string;
    selectedAddons: string[];
    selectedDate: string;
    selectedTime: string;
};

export default function Confirmation({
    selectedVehicle,
    selectedService,
    selectedAddons,
    selectedDate,
    selectedTime,
}: ConfirmationProps) {
    const vehicle = vehicles.find(
        (vehicle) => vehicle.id === selectedVehicle
    );

    const service = services.find(
        (service) => service.id === selectedService
    );

    const selectedAddonData = addons.filter((addon) =>
        selectedAddons.includes(addon.id)
    );

    if (!vehicle || !service) {
        return null;
    }

    const servicePrice =
    service.prices[vehicle.priceCategory];

    const addonTotal = selectedAddonData.reduce((total, addon) => {
    if (typeof addon.price === "number") {
        return total + addon.price;
    }

    return total + addon.price.min;
}, 0);

    const total = servicePrice + addonTotal;

    return (
        <div>
            <div className="text-center">
                <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
                    Step 5
                </p>

                <h2 className="mt-4 text-3xl font-black">
                    Confirm Your Appointment
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
                    Review your selections below before confirming your appointment.
                </p>
            </div>

            <div className="mt-10 space-y-6">

                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
                    <h3 className="text-lg font-bold">
                        Vehicle
                    </h3>

                    <p className="mt-3 text-zinc-300">
                        {vehicle.name}
                    </p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-bold">
                                Service
                            </h3>

                            <p className="mt-3 text-zinc-300">
                                {service.name}
                            </p>

                            <p className="mt-1 text-sm text-zinc-500">
                                {service.duration} minutes
                            </p>
                        </div>

                        <p className="text-lg font-bold">
                            ${servicePrice}
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
                    <h3 className="text-lg font-bold">
                        Add-Ons
                    </h3>

                    {selectedAddonData.length > 0 ? (
                        <div className="mt-4 space-y-3">
                            {selectedAddonData.map((addon) => (
                                <div
                                    key={addon.id}
                                    className="flex items-center justify-between"
                                >
                                    <p className="text-zinc-300">
                                        {addon.name}
                                    </p>

                                    <p className="font-semibold">
                                        {typeof addon.price === "number"
                                            ? `$${addon.price}`
                                            : `$${addon.price.min}–$${addon.price.max}`}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="mt-3 text-zinc-500">
                            No add-ons selected
                        </p>
                    )}
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
                    <h3 className="text-lg font-bold">
                        Appointment
                    </h3>

                    <div className="mt-4 space-y-2 text-zinc-300">
                        <p>
                            <span className="font-semibold">Date:</span>{" "}
                            {selectedDate}
                        </p>

                        <p>
                            <span className="font-semibold">Time:</span>{" "}
                            {selectedTime}
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border border-blue-900 bg-blue-950/20 p-6">
                    <div className="flex items-center justify-between">
                        <p className="text-xl font-bold">
                            Estimated Total
                        </p>

                        <p className="text-2xl font-black text-blue-400">
                            ${total}
                        </p>
                    </div>

                    <p className="mt-2 text-sm text-zinc-500">
                        Payment is not required online. Your appointment will be confirmed after submission.
                    </p>
                </div>

            </div>
        </div>
    );
}