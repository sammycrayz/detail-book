export default function Navbar() {
    return (
        <nav className="flex items-center justify-between px-8 py-6">
            <h1 className="text-2xl font-bold">
            S&R Detailing
            </h1>

            <button className="rounded-lg bg-blue-700 px-5 py-2 text-white hover:bg-blue-600 transition">
            Book Now
            </button>
            </nav>
    );
}