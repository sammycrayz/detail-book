import { siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-zinc-800 bg-black/90 px-8 py-6 backdrop-blur">
            <h1 className="text-2xl font-black tracking-wide">
            {siteConfig.businessName}
            </h1>

        <div className="flex items-center gap-8">
                <a href="#home" className="text-sm hover:text-blue-400 transition">
                    Home
                </a>

                <a href="#services" className="text-sm hover:text-blue-400 transition">
                    Services
                </a>

                <a href="#gallery" className="text-sm hover:text-blue-400 transition">
                    Gallery
                </a>

               <Link
                    href="/contact"
                    className="text-sm hover:text-blue-400 transition"
                >
                    Contact
                </Link>
        
            <Link href="/book">
                <Button>
                    Book Now
                    </Button>
            </Link>
                
            </div>
        </nav>
    );
}