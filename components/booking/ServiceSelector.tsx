import { services } from "@/data/services";
import { vehicles } from "@/data/vehicles";

type ServiceSelectorProps = {
    selectedVehicle: string;
    selectedService: string | null;
    onSelect: (serviceId: string) => void;
};

function formatDuration(minutes: number) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) {
        return `About ${minutes} min`;
    }

    if (remainingMinutes === 0) {
        return `About ${hours} ${hours === 1 ? "hour" : "hours"}`;
    }

    return `About ${hours} hr ${remainingMinutes} min`;
}

export default function ServiceSelector({
    selectedVehicle,
    selectedService,
    onSelect,
}: ServiceSelectorProps) {
    const vehicle = vehicles.find((item) => item.id === selectedVehicle);

    if (!vehicle) {
        return null;
    }

    return (
        <div>
            <div className="text-center">
                <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
                    Step 2
                </p>

                <h2 className="mt-4 text-3xl font-black">
                    Choose Your Service
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
                    Select one main service for your {vehicle.name.toLowerCase()}.
                    Your price updates automatically based on your vehicle type.
                </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
                {services.map((service) => {
                    const isSelected = selectedService === service.id;
                    const price = service.prices[vehicle.priceCategory];

                    return (
                        <button
                            key={service.id}
                            type="button"
                            onClick={() => onSelect(service.id)}
                            className={`rounded-xl border p-6 text-left transition ${
                                isSelected
                                    ? "border-blue-500 bg-blue-950/40"
                                    : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"
                            }`}
                        >
                            <div className="flex items-start justify-between gap-4">
                                <h3 className="text-xl font-bold">{service.name}</h3>
                                <span className="shrink-0 text-xl font-black text-blue-400">
                                    ${price}
                                </span>
                            </div>

                            <p className="mt-3 text-sm leading-6 text-zinc-400">
                                {service.description}
                            </p>

                            <p className="mt-5 text-sm font-semibold text-zinc-300">
                                {formatDuration(service.duration)}
                            </p>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
