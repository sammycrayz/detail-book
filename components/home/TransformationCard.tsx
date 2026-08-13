import Image from 'next/image';

type TransformationCardProps = {
    title: string;
    before: string;
    after: string;
};

export default function TransformationCard({
    title,
    before,
    after,
}: TransformationCardProps) {
    return (
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">

            <h3 className="text-xl font-bold">
                {title}
            </h3>

            <div className="mt-6 grid gap-4 md:grid-cols-2">

                <div>
                    <p className="mb-2 text-sm font-semibold text-zinc-400">
                        Before
                    </p>

                    <div className="relative aspect-square overflow-auto rounded-lg">
                    <Image
                    src={before}
                    alt={`${title} before`}
                    className="rounded-lg object-cover"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    </div>
                </div>

                    <div>
                        <p className="mb-2 text-sm font-semibold text-zinc-400">
                            After
                        </p>

                        <div className="relative aspect-square overflow-auto rounded-lg">
                        <Image
                        src={after}
                        alt={`${title} after`}
                        className="rounded-lg object-cover"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        </div>
                    </div>
                </div>
            </div>
        );
}