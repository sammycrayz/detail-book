type ServiceCardProps = {
    title: string;
    description: string;
    price: string;

};

export default function ServiceCard({
    title,
    description,
    price,
}: ServiceCardProps) {
    return (
        <div className="group rounded-xl border border-zinc-800 bg-zinc-950 p-6 transition hover:-translate-y-1 hover:border-blue-600">
            <div className="mb-4 h-1 w-12 rounded-full bg-blue-600" />
            <h3 className="text-xl font-bold transition group-hover:text-blue-400">
                {title}
            </h3>

            <p className="mt-3 text-zinc-400">
                {description}
            </p>

            <p className="mt-6 text-2xl font-black text-blue-400">
                {price}
            </p>
        </div>
    );
}