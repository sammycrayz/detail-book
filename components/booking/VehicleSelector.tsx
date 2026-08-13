import { vehicles } from "@/data/vehicles";

type VehicleSelectorProps = {
    selectedVehicle: string | null;
    onSelect: (vehicleId: string) => void;
};

export default function VehicleSelector({
    selectedVehicle,
    onSelect,
}: VehicleSelectorProps) {
    return (
        <div>
            <div className="text-center">
                <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
                    Step 1
                </p>

                <h2 className="mt-4 text-3xl font-black">
                    Choose Your Vehicle
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
                    Select the vehicle type that best matches the vehicle
                    you&apos;re bringing in for service.
                </p>
            </div>
            
            <div className="mt-10 grid gap-6 md:grid-cols-3">
                {vehicles.map((vehicle) => {
                    const isSelected = selectedVehicle === vehicle.id;

                    return (
                        <button
                            key={vehicle.id}
                            type="button"
                            onClick={() => onSelect(vehicle.id)}
                            className={`rounded-xl border p-6 text-left transition ${
                                isSelected
                                    ? "border-blue-500 bg-blue-950/40"
                                    : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"
                            }`}
                        >
                            <h3 className="text-xl font-bold">
                                {vehicle.name}
                            </h3>

                            <p className="mt-2 text-sm text-zinc-400">
                                {vehicle.priceCategory === "car"
                                    ? "Standard car pricing"
                                    : vehicle.priceCategory === "suvTruck"
                                        ? "SUV and Truck pricing"
                                        : "XL Truck and Van pricing"}
                            </p>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}