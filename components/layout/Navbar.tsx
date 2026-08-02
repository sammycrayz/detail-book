import { siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between border-b border-zinc-800 bg-black px-8 py-6">
            <h1 className="text-2xl font-black tracking-wide">
            {siteConfig.businessName}
            </h1>

        <div className="flex items-center gap-8">
                <a href="#" className="text-sm hover:text-blue-400 transition">
                    Home
                </a>

                <a href="#" className="text-sm hover:text-blue-400 transition">
                    Services
                </a>

                <a href="#" className="text-sm hover:text-blue-400 transition">
                    Gallery
                </a>

                <a href="#" className="text-sm hover:text-blue-400 transition">
                    Contact
                </a>
        

                <Button>
                    Book Now
                    </Button>
            </div>
        </nav>
    );
}