const steps = [
    "Vehicle",
    "Service",
    "Add-ons",
    "Schedule",
    "Confirm",
];

type BookingStepsProps = {
    currentStep: number;
};

export default function BookingSteps({
    currentStep,
}: BookingStepsProps) {
    return (
        <div className="mb-12">
            <div className="mx-auto flex max-w-4xl items-center justify-center">
                {steps.map((step, index) => {
                    const stepNumber = index + 1;
                    const isActive = stepNumber === currentStep;
                    const isComplete = stepNumber < currentStep;

                    return (
                        <div
                            key={step}
                            className="flex items-center"
                        >
                            <div className="flex flex-col items-center">
                                <div
                                    className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold transition ${
                                        isActive || isComplete
                                            ? "border-blue-500 bg-blue-700 text-white"
                                            : "border-zinc-700 bg-zinc-900 text-zinc-500"
                                    }`}
                                >
                                    {stepNumber}
                                </div>

                                <span
                                    className={`mt-2 text-xs font-semibold ${
                                        isActive
                                            ? "text-blue-400"
                                            : "text-zinc-500"
                                    }`}
                                >
                                    {step}
                                </span>
                            </div>

                            {index < steps.length - 1 && (
                                <div
                                    className={`mx-4 h-px w-16 ${
                                        isComplete
                                            ? "bg-blue-700"
                                            : "bg-zinc-800"
                                    }`}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}