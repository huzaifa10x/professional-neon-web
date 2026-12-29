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
        <section className="w-full py-4 px-4 sm:px-6 sm:py-5 lg:px-8">
            <div className="mx-auto max-w-6xl">
                {/* Main Title */}
                <p
                    id="our-capabilities"
                    className="mt-2 text-center font-heading text-[20px] font-bold leading-[1.15] sm:text-[24px] tracking-[-0.015em] text-ink md:mt-3 md:text-[50px]"
                >
                    Our <span className="text-[#b08400]">Production & Execution</span> Capabilities
                </p>

                {/* Subtitle */}
                <p className="mx-auto mt-1.5 max-w-[960px] text-center font-heading text-[12px] font-semibold leading-snug text-muted sm:text-[13px] md:mt-2.5 md:text-[20px]">
                    From state-of-art manufacturing to breathtaking on-site installation across the UAE
                </p>
                <div className="grid grid-cols-1 gap-4 mt-4 sm:grid-cols-2 sm:gap-6 sm:mt-6 lg:grid-cols-3">
                    {capabilities.map((item, n) => (
                        <div key={item.title} className="group flex flex-col drop-shadow-xl rounded-2xl bg-white pb-3 p-2 sm:pb-5 transition-shadow duration-300 hover:shadow-xl">
                            {/* Image Container */}
                            <div className="relative aspect-[16/10] w-full sm:aspect-[1.08/1] overflow-hidden rounded-2xl bg-neutral-100">
                                <Image
                                    src={item.image}
                                    alt={item.alt}
                                    fill
                                    // The first photo is the largest thing on a phone's first screen: load it at once.
                                    loading={n === 0 ? "eager" : "lazy"}
                                    fetchPriority={n === 0 ? "high" : "auto"}
                                    quality={70}
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
                                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                                />
                            </div>

                            {/* Text Content */}
                            <div className="mt-2.5 text-center sm:mt-3.5">
                                <h3 className="text-base font-extrabold tracking-tight sm:text-2xl">
                                    {item.title}
                                </h3>
                                <p className="mt-0.5 text-[13px] font-semibold sm:mt-1 sm:text-base">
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
