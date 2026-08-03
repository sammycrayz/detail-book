export default function Contact () {
    return (
        <section id="contact" className="px-8 py-24">
            <div className="mx-auto max-w-6xl">

                <div className="text-center">
                    <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
                        Contact
                    </p>

                    <h2 className="mt-4 text-4xl font-black">
                        Get In Touch
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
                        Have questions or ready to schedule your next detail?
                        Reach out today and we&apos;ll help get your vehicle looking
                        its absolute best.
                    </p>
                </div>

                <div className="mt-16 grid gap-8 md:grid-cols-2">

                    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-8">
                        <h3 className="text-xl font-bold">
                            Contact Information
                        </h3>

                        <div className="mt-8 space-y-6">

                            <div>
                                <p className="text-sm uppercase tracking-widest text-blue-400">
                                    Phone
                                </p>

                                <p className="mt-2 text-lg">
                                    (240)-410-9982
                                    <br />
                                    (301)-723-0080
                                </p>
                            </div>

                            <div>
                                <p className="text-sm uppercase tracking-widest text-blue-400">
                                    Email
                                </p>

                            <p className="mt-2 text-lg">
                                carterschrec@gmail.com
                            </p>
                            </div>

                            <div>
                                <p className="text-sm uppercase tracking-widest text-blue-400">
                                    Instagram
                                </p>

                                <p className="mt-2 text-lg">
                                    @srdetailing
                                </p>
                            </div>

                            <div>
                                <p className="text-sm uppercase tracking-widest text-blue-400">
                                    Availability
                                </p>

                                <p className="mt-2 text-lg">
                                    By Appointment
                                </p>
                            </div>

                        </div>
                    </div>

                    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-8">
                        <h3 className="text-xl font-bold">
                            Service Area
                        </h3>

                        <p className="mt-6 text-zinc-400">
                            S&amp;R Detailing proudly serves customers who bring 
                            their vehicles to us for professional interior and
                            exterior detailing services.
                        </p>
                        </div>

                        <div className="mt-8 rounded-lg border border-blue-900 bg-blue-950/30 p-6">
                            <p className="font-semibold text-blue-300">
                                By Appointment Only
                            </p>

                            <p className="mt-3 text-zinc-300">
                                Contact us to discuss your vehicle, receive a
                                quote, and schedule a convenient appointment.
                            </p>
                        </div>
                </div>
            </div>
        </section>
    );
}