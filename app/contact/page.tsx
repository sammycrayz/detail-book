import Contact from "@/components/contact/Contact";
import Link from "next/link";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-black px-8 py-16 text-white">
            <Link
                href="/"
                className="inline-flex rounded-lg border border-zinc-700 px-4 py-2 text-sm font-semibold transition hover:border-blue-400 hover:text-blue-400"
            >
                ← Back to Home
            </Link>

            <Contact />
        </main>
    );
}
