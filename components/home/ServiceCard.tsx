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
        <div className="rounded-xl border-zinc-800 bg-zinc-950 p-6">
            <h3 className="text-xl font-bold">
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