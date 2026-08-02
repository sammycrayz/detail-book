const reasons = [
    {
        title: "Attention to Detail",
        description:
        "We take pride in our meticulous approach to car detailing, ensuring every nook and cranny is thoroughly cleaned and polished.",
    },
    {
        title: "Premium Results",
        description:
        "We use high-quality products and techniques to deliver a showroom shine that exceeds your expectations.",
    },
    {
        title: "Personalized Service",
        description:
        "We understand that every vehicle is unique, and we tailor our services to meet your specific needs and preferences.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="px-8 py-20">
            <div className="mx-auto max-w-6xl">

            <div className="text-center">
                <h2 className="text-4xl font-black">
                    Why Choose S&R?
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
                    More than just a clean vehicle - we deliver experience built on care, quality, and craftsmanship.
                </p>
            </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {reasons.map((reason) => (
                        <div
                            key={reason.title}
                            className="group rounded-xl border border-zinc-800 bg-zinc-950 p-6 transition hover:-translate-y-1 hover:border-white">
                                <div className="mb-4 h-1 w-12 rounded-full bg-white" />
                                <h3 className="text-xl font-bold">
                                    {reason.title}
                                </h3>

                                <p className="mt-3 text-zinc-400">
                                    {reason.description}
                                </p>
                            </div>
                    ))}
                </div>
            </div>
        </section>
    );
}