import {services} from "@/config/services";
import ServiceCard from "@/components/home/ServiceCard";

export default function Services() {
    return (
        <section id="services" className="px-8 py-20">
            <div className="mx-auto max-w-6xl">

            <div className="text-center"> 
                <h2 className="text-4xl font-black">
                    Our Services
                </h2>

                <p className="mx-auto mt-4 text-zinc-400">
                    Professional detailing services designed 
                    to bring your vehicle back to life.
                </p>

                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {services.map((service) => (
                        <ServiceCard 
                            key={service.title}
                            title={service.title}
                            price={service.price}
                            description={service.description}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}   