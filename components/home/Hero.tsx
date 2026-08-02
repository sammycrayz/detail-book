import Button from "@/components/ui/Button";

export default function Hero () {
    return (
        <section className= "flex min-h-[85vh] items-center px-8">
            <div className= "max-w-2xl">
                <p className= "mb-3 text-blue-500 font-semibold uppercase tracking-widest">
                    Auto Detailing
                </p>

            <h1 className= "text-6xl font-black leading-tight">
                SHOWROOM SHINE.
                <br />
                AT YOUR DOORSTEP.
            </h1>

            <p className= "mt-6 text-lg text-zinc-400">
                Professional detailing that restores your vehicle&apos;s shine
                without you ever leaving your home.
            </p>

            <div className= "mt-10 flex gap-4">
                <Button>
                Book Now
                </Button>

                <Button variant="secondary">
                    View Services
                </Button>
            </div>
            </div>
            </section>
    )
}