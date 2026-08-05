import { MapPin, CalendarDays } from "lucide-react";

export default function LocationCard() {
    return (
        <div className="h-full rounded-xl border border-zinc-800 bg-zinc-950 p-8">
            
            <h3 className="text-xl font-bold">
                Visit S&R
            </h3>

            <div className="mt-6 aspect-video overflow-hidden rounded-lg border border-zinc-800">
               <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3074.625918143626!2d-78.84611708815541!3d39.59058047146592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89ca9ab423ee028d%3A0xfe129f87cf69ccd4!2s13814%20Illinois%20Ave%2C%20Cresaptown%2C%20MD%2021502!5e0!3m2!1sen!2sus!4v1785887784602!5m2!1sen!2sus"
                    className="h-full w-full"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                />
            </div>

        <div className="mt-6 flex items-start gap-3">

            <MapPin className="mt-1 text-blue-400" size={20} />

            <div>
                
                <a
                    href="https://www.google.com/maps/search/?api=1&query=13814+Illinois+Ave+Cresaptown+MD+21502"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold transition hover:text-blue-400"
                >
                    13814 Illinois Ave
                    <br />
                    Cresaptown, MD 21502
                </a>

                <br />

                <a
                    href="https://www.google.com/maps/search/?api=1&query=13814+Illinois+Ave+Cresaptown+MD+21502"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-600"
                >
                    Get Directions
                </a>

            </div>
        </div>

        

            <div className="mt-8 border-t border-zinc-800 pt-6">

                <div className="flex items-center gap-2 text-blue-400">

                    <CalendarDays size={18} />

                    <p className="text-sm uppercase tracking-widest">
                        Appointments
                    </p>

                </div>

                    <p className="mt-3 text-zinc-300">
                        We operate by appointment so every vehicle receives 
                        the time and attention it deserves.
                    </p>

            </div>

        </div>
    );
}