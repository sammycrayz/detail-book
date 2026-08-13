import { addons } from "@/data/addons";

type AddonSelectorProps = {
    selectedAddons: string[];
    onToggle: (addonId: string) => void;
};

export default function AddonSelector({
    selectedAddons,
    onToggle,
}: AddonSelectorProps) {
    return (
        <div>
            <div className="text-center">
                <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
                    Step 3
                </p>

                <h2 className="mt-4 text-3xl font-black">
                    Add Extra Services
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
                    Customize your detail with any additional services your 
                    vehicle may need. 
                    
                    Want to keep it simple? If you don&apos;t need any add-ons, just click the button below to continue.
                                  
                </p>
            </div>

            <div className="mt-10 grid gap-4 md:grip-cols-2">
                {addons.map((addon) => {
                    const isSelected = selectedAddons.includes(addon.id);

                    return (
                        <button
                            key={addon.id}
                            type="button"
                            onClick={() => onToggle(addon.id)}
                            className={`rounded-xl border p-6 text-left transition ${
                                isSelected
                                    ? "border-blue-500 bg-blue-950/40"
                                    : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"
                            }`}
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h3 className="text-lg font-bold">
                                        {addon.name}
                                    </h3>

                                    {addon.description && (
                                        <p className="mt-2 text-sm text-zinc-400">
                                            {addon.description}
                                        </p>
                                    )}
                                </div>

                                <span className="shrink-0 font-semibold text-blue-400">
                                    {addon.id === "pet-hair-removal"
                                        ? "Starting at $25"
                                        : `$${addon.price}`}
                                </span>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}