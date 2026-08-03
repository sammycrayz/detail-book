import {siteConfig } from "@/config/site";

export default function Footer() {
    return (
        <footer className="border-t border-zinc-800 px-8 py-10">

            <div className="mx-auto flex max-w-6xl flex-coll items-center justify-between gap-6 text-center md:flex-row md:text-left">

                <div>
                    <h2 className="text-xl font-black">
                        {siteConfig.businessName}
                    </h2>

                    <p className="mt-2 text-sm text-zinc-500">
                        Professional automative detailing that brings your
                        vehicle back to showroom condition.
                    </p>
                </div>

                <div className="text-right text-sm text-zinc-500">
                   <p>
                    © {new Date().getFullYear()} {siteConfig.businessName}.
                   </p>
                    
                    <p className="mt-1">
                        All rights reserved.
                    </p>
                    
                    <p className="mt-4 text-zinc-600">
                        Designed & Developed by Sam
                    </p>
                    
                </div>

            </div>

        </footer>
    );
}