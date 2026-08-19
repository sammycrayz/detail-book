import Link from "next/link";

import AdminSidebar from "@/components/admin/AdminSidebar";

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

export default function AdminLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-screen bg-black text-white">
            <div className="flex min-h-screen">
                <AdminSidebar />

                <div className="min-w-0 flex-1">
                    <div className="border-b border-zinc-800 bg-zinc-950 px-6 py-4 md:hidden">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                            S&R Detailing
                        </p>

                        <p className="mt-1 text-xs text-zinc-500">
                            Admin Dashboard
                        </p>

                        <nav className="mt-4 flex gap-2 overflow-x-auto">
                            {navigation.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="whitespace-nowrap rounded-lg border border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-400 transition hover:border-zinc-600 hover:text-white"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <main>{children}</main>
                </div>
            </div>
        </div>
    );
}