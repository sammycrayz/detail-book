import {transformations } from "@/config/gallery";
import TransformationCard from "@/components/home/TransformationCard";

export default function Gallery() {
    return (
            <section id="gallery" className="px-8 py-20">
                <div className="mx-auto max-w-6xl">

                    <div className="text-center">
                        <h2 className="text-4xl font-black">
                            Interior Transformations
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
                            See the difference professional detailing can make.
                        </p>
                    </div>

                <div className="mt-10 space-y-8">
                    {transformations.map((transformation) => (
                        <TransformationCard
                            key={transformation.before}
                            title={transformation.title}
                            before={transformation.before}
                            after={transformation.after}
                            />
                    ))}
                </div>

                </div>
            </section>
    );
}