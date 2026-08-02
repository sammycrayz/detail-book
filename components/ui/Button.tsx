type ButtonProps ={
    children: React.ReactNode;
    variant?: "primary" | "secondary";
};

export default function Button ({
    children,
    variant = "primary",
}: ButtonProps) {
    const baseStyles = 
        "rounded-lg px-6 py-3 font-semibold transition";

    const variantStyles = {
        primary: 
            "bg-blue-700 text-white hover:bg-blue-400",

        secondary: 
        "border border-white text-white hover:bg-white hover:text-black",
    };

    return (
        <button 
        className={`${baseStyles} ${variantStyles[variant]}`}
        >
            {children}
        </button>
    );
}