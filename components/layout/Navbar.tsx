import { siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 flex flex-col items-center gap-4 border-b border-zinc-800 bg-black/90 px-6 py-5 backdrop-blur sm:flex-row sm:justify-between sm:px-8 sm:py-6">
            <h1 className="text-2xl font-black tracking-wide">
            {siteConfig.businessName}
            </h1>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-end sm:gap-8">
                <a href="#home" className="text-sm hover:text-blue-400 transition">
                    Home
                </a>

                <a href="#services" className="text-sm hover:text-blue-400 transition">
                    Services
                </a>

                <a href="#gallery" className="text-sm hover:text-blue-400 transition">
                    Gallery
                </a>

                <a href="#contact" className="text-sm hover:text-blue-400 transition">
                    Contact
                </a>
        
            <Link href="/book">
                <Button>
                    Book Now
                    </Button>
            </Link>
                
            </div>
        </nav>
    );
}
