import {
    Phone,
    Mail,
    CalendarDays,
    Globe,
} from "lucide-react";

export default function ContactInfo() {
    return (
        <div className="h-full rounded-xl border border-zinc-800 bg-zinc-950 p-8">

                        <h3 className="text-xl font-bold">
                            Contact Us
                        </h3>

                        <div className="mt-8 space-y-8">

                            <p className="mt-3 text-zinc-400">
                                We&apos;d love to hear from you. Reach out to schedule an appointment or 
                                ask any questions about our detailing services.
                            </p>

                            <div>
                                <div className="flex items-center gap-2 text-blue-400">
                                    <Phone size={18} />
                                <p className="text-sm uppercase tracking-widest">
                                    Call Us
                                </p>
                                </div>

                                <a
                                    href="tel:2404109982"
                                    className="mt-2 block text-lg transition hover:text-blue-400"
                                >
                                    (240) 410-9982
                                </a>

                                <a
                                    href="tel:3017230080"
                                    className="block text-lg transition hover:text-blue-400"
                                >
                                    (301) 723-0080
                                </a>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 text-blue-400">
                                    <Mail size={18} />
                                <p className="text-sm uppercase tracking-widest">
                                    Email Us
                                </p>
                                </div>

                           <a
                                href="mailto:carterschrec@gmail.com"
                                className="mt-2 block text-lg transition hover:text-blue-400"
                            >
                                carterschrec@gmail.com
                            </a>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 text-blue-400">
                                    <Globe size={18} />
                                    <p className="text-sm uppercase tracking-widest">
                                        Follow Us
                                    </p>
                                </div>

                                <a
                                    href="https://facebook.com/share/1D8yrnWwyr/?mibextid=wwXlfr"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-2 block text-lg transition hover:text-blue-400"
                                >
                                    S&R Detailing
                                </a>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 text-blue-400">
                                    <CalendarDays size={18} />
                                <p className="text-sm uppercase tracking-widest">
                                    Appointments
                                </p>
                                </div>

                                <p className="mt-2 text-lg">
                                    By Appointment
                                </p>
                            </div>

                        </div>
                    </div>
    );
}