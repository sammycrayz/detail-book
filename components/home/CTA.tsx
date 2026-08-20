import Button from "@/components/ui/Button";
import Link from "next/link";

export default function CTA() {
    return (
        <section className="px-8 py-24">
            <div className="mx-auto max-w-5xl rounded-3xl border border-blue-900 bg-gradient-to-br from-zinc-950 via-zinc-900 to-blue-950 p-12 text-center">

                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                    Ready to Get Started?
                </p>

                <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
                    GIVE YOUR VEHICLE
                    <br />
                    THE CARE IT DESERVES
                </h2>

                <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300">
                    Whether you need a quick refresh or a full interior restoration,
                    S&amp;R Detailing is ready to help bring your vehicle back to life.
                </p>

                <div className="mt-10 flex justify-center">
                    <Link href="/book">
                        <Button>
                            Book Your Detail
                        </Button>
                    </Link>
                </div>

            </div>
        </section>
    );
}