
import { PageBanner } from '@/components/pages/PageBanner';
import fs from 'fs';
import path from 'path';
import Image from 'next/image';

export default function Page() {
    const crumbs = [
        { name: "Home", path: "/" },
        { name: "Our Clients", path: "/our-clients/" },
    ];

    const clientsDirectory = path.join(
        process.cwd(),
        'public',
        'images',
        'our-clients'
    );

    const clientImages = fs
        .readdirSync(clientsDirectory)
        .filter((file) => /\.(png|jpe?g|svg|webp)$/i.test(file));

    return (
        <>
            <PageBanner
                image="/images/pages/about-banner.webp"
                title="Our Clients"
                crumbs={crumbs}
            />

            <section className="py-20 lg:py-28 bg-slate-50/50">
                <div className="container-site mx-auto px-4 max-w-7xl">
                    {/* Optional Section Header */}
                    <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-2">
                            Trusted Partners
                        </p>
                        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
                            Powering industry-leading teams
                        </h2>
                    </div>

                    {/* Logo Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6">
                        {clientImages.map((image, index) => (
                            <div
                                key={image}
                                className="group relative flex items-center justify-center p-6 lg:p-8 bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-2xl shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 hover:border-slate-300/80 transition-all duration-300 ease-out min-h-[120px]"
                            >
                                <Image
                                    src={`/images/our-clients/${image}`}
                                    alt={`Client ${index + 1}`}
                                    width={160}
                                    height={80}
                                    className="max-h-19 w-auto max-w-[140px] object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 ease-out"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
