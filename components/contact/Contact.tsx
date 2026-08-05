import ContactInfo from "@/components/contact/ContactInfo";
import LocationCard from "@/components/contact/LocationCard";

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
                    
                    <ContactInfo />

                    <LocationCard />
                    
                    </div>

                                        </div>
                   
                </section>
    );
}