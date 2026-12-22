import Image from 'next/image';
import React from 'react'

export default function ServicesSection() {
    const capabilities = [
        {
            title: "Manufacturing",
            description: "In-house production capabilities.",
            image: "/images/home/Manufacturing.png",
            alt: "In-house manufacturing and CNC laser cutting",
        },
        {
            title: "Creativity",
            description: "Professional design and concepts.",
            image: "/images/home/Creativity.png",
            alt: "Custom exhibition booth design concept",
        },
        {
            title: "Execution",
            description: "Installation and project delivery.",
            image: "/images/home/Execution.png",
            alt: "Workers installing large signage on site",
        },
    ];
    return (
        <section className="w-full py-12 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {capabilities.map((item) => (
                        <div key={item.title} className="group flex flex-col">
                            {/* Image Container */}
                            <div className="relative aspect-[1.08/1] w-full overflow-hidden rounded-2xl bg-neutral-100">
                                <Image
                                    src={item.image}
                                    alt={item.alt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                                />
                            </div>

                            {/* Text Content */}
                            <div className="mt-3.5">
                                <h3 className="text-base font-semibold tracking-tight text-neutral-900">
                                    {item.title}
                                </h3>
                                <p className="mt-1 text-sm text-neutral-500">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
