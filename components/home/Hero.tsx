import Button from "@/components/ui/Button";
import Link from "next/link";

export default function Hero () {
    return (
        <section id="home" className= "flex min-h-[85vh] items-center px-8">
            <div className= "mx-auto max-w-3xl text-center">

                <p className= "mb-3 text-blue-500 font-semibold uppercase tracking-widest">
                    Auto Detailing
                </p>

            <h1 className= "text-6xl font-black leading-tight">
                SHOWROOM SHINE.
                <br />
                ALL THE TIME.
            </h1>

            <p className= "mx-auto mt-6 text-lg text-zinc-400">
                Professional detailing that restores your vehicle&apos;s appearance with precision, care, and attention to detail
            </p>

            <div className="mt-10 flex justify-center gap-4">
                <Link href="/book">
                    <Button>
                        Book Now
                    </Button>
                </Link>

                <a href="#services">
                    <Button variant="secondary">
                        View Services
                    </Button>
                </a>
            </div>
        </div>
        </section>
    )
}