"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
    {
        name: "Dashboard",
        href: "/admin",
    },
    {
        name: "Bookings",
        href: "/admin/bookings",
    },
    {
        name: "Schedule",
        href: "/admin/schedule",
    },
    {
        name: "Customers",
        href: "/admin/customers",
    },
    {
        name: "Settings",
        href: "/admin/settings",
    },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden w-64 shrink-0 border-r border-zinc-800 bg-zinc-950 md:flex md:flex-col">
            <div className="border-b border-zinc-800 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                    S&R Detailing
                </p>

                <p className="mt-2 text-xs text-zinc-500">
                    Admin Dashboard
                </p>
            </div>

            <nav className="flex-1 p-4">
                <div className="space-y-1">
                    {navigation.map((item) => {
                        const isActive =
                            item.href === "/admin"
                                ? pathname === "/admin"
                                : pathname.startsWith(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`block rounded-lg px-4 py-3 text-sm font-semibold transition ${
                                    isActive
                                        ? "bg-blue-950/50 text-blue-400"
                                        : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                                }`}
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                </div>
            </nav>

            <div className="border-t border-zinc-800 p-4">
                <Link
                    href="/"
                    className="block rounded-lg px-4 py-3 text-sm font-semibold text-zinc-500 transition hover:bg-zinc-900 hover:text-white"
                >
                    ← Back to Website
                </Link>
            </div>
        </aside>
    );
}