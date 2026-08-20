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
            <div className="mx-auto flex w-full max-w-4xl items-center justify-center sm:w-auto">
                {steps.map((step, index) => {
                    const stepNumber = index + 1;
                    const isActive = stepNumber === currentStep;
                    const isComplete = stepNumber < currentStep;

                    return (
                        <div
                            key={step}
                            className="flex items-center"
                        >
                            <div className="flex w-12 flex-col items-center sm:w-auto">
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
                                    className={`mt-2 text-center text-xs font-semibold leading-tight ${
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
                                    className={`mx-1 h-px flex-1 sm:mx-4 sm:w-16 sm:flex-none ${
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