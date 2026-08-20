import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Footer() {
    return (
        <footer className="border-t border-zinc-800 px-8 py-10">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

                <div>
                    <h2 className="text-xl font-black">
                        {siteConfig.businessName}
                    </h2>

                    <p className="mt-2 max-w-sm text-sm text-zinc-500">
                        Professional automotive detailing that brings your
                        vehicle back to showroom condition.
                    </p>
                </div>

                <div className="flex flex-col gap-4 text-sm text-zinc-500 md:text-right">
                    <div className="flex gap-6 justify-center md:justify-end">
                        <Link
                            href="/book"
                            className="transition hover:text-blue-400"
                        >
                            Book Appointment
                        </Link>

                        <Link
                            href="/contact"
                            className="transition hover:text-blue-400"
                        >
                            Contact Us
                        </Link>
                    </div>

                    <div>
                        <p>
                            © {new Date().getFullYear()} {siteConfig.businessName}.
                        </p>

                        <p className="mt-1">
                            All rights reserved.
                        </p>

                        <p className="mt-4 text-zinc-600">
                            Designed & Developed by{" "}
                            <a
                                href="https://sammycrayz.github.io/sammy-portfolio/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition hover:text-blue-400"
                            >
                                Sam
                            </a>
                        </p>
                    </div>
                </div>

            </div>
        </footer>
    );
}