import { PageBanner } from '@/components/pages/PageBanner';
import React from 'react';

interface SignItem {
    text: string;
}

const chevronLeftItems: SignItem[] = [
    {
        text: 'Light box with flex face – it is the most common sign used in the country. Cheap and easy to install. More often than not, the lighting system used is fluorescent.',
    },
    {
        text: '3D letters – made from stainless steel, aluminum with powder coating, acrylic and channelume materials.',
    },
    {
        text: '3D LED illuminated letters – the same 3D letters but with additional lighting backlit or front lit with LED lighting system.',
    },
];

const chevronRightItems: SignItem[] = [
    {
        text: 'Company/Building Name Boards and Sign Boards– different materials are used for these kind of signs.',
    },
    {
        text: '3D neon illuminated letters – the same 3D letters but with additional lighting backlit or fronlit with neon lighting system.',
    },
    {
        text: '3D channelume letters with acrylic face either with neon or LED illumination. Aluminum box stencil or down-cut according to the design.',
    },
];

const plainParagraphItems: string[] = [
    'Hoardings – these signs we usually see in an on-going construction covering the whole site in order for the people not to see what is going on inside it. Some contractors are placing their advertisement in the hoarding, thus, this serves as a very useful signage to them.',
    'Construction Signs– aside from hoarding, construction sign are very important in a construction site, showing all the names of contractors, consultants and the type of building they are making.',
    'Traffic and Way-finding/directional signs – these are street signs directing the people of the location of your business and traffic signs as required for all the roads in the country.',
    'Warning/Caution/Emergency Signs – fire, emergency, no smoking, danger, evacuation and any other warning and emergency signs.',
    'Totem/Tower/Monument Signs – these are either illuminated or non-illuminated, these signs we usually see in the petrol stations and car showrooms but they can also be used for another purposes.',
    'Vehicle graphics or branding – these are signs made usually from stickers. The company’s advertisement is printed in the sticker and then pasted on the specific car allowing the vehicle as a mobile advertising.',
];

const checkLeftItems: SignItem[] = [
    {
        text: 'Reception signs – signs in the reception area of the building.',
    },
    {
        text: 'Office Signs – used in identifying office name inside the buildings wherein different companies are occupying.',
    },
    {
        text: 'Room Signs/Door Signs – used to identify hotel room numbers, flat numbers and villa numbers. It also used for toilet signs, electrical room signs, mechanical room signs, telephone room signs, lift signs and others.',
    },
    {
        text: 'Restaurant Signs – restaurant names, menus, menu boards, menu stands, advertising boards, displays stands, etc.',
    },
    {
        text: 'Car Park Signs – used in car park signs like entrance signs, exit signs, minimum height limits etc.',
    },
];

const checkRightItems: SignItem[] = [
    {
        text: 'Hotel Signs – include all the signs you see in the hotels, like reception desk signs, information signs, room signs, lobby signs, lift signs, manager room, office room, security rooms etc.',
    },
    {
        text: 'Way Finding/Directional Signs – these are signs telling where to go or where the location of a specific place in a building is.',
    },
    {
        text: 'Display Stands – for store displays, TV stands, brochure stands, product stands and all kinds of stand showcasing the products and services of the company.',
    },
    {
        text: 'Exhibition Stands – used in the exhibitions like tables, backdrops, walls, display stands, and all others.',
    },
    {
        text: 'Warning/Caution Signs – no smoking sign, fire emergency exit plans, evacuation signs, fire hose reels, water tanks, fire extinguisher signs, don’t panic signs.',
    },
];

function ChevronBadge() {
    return (
        <span
            aria-hidden="true"
            className="mt-[3px] flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full bg-[#FBBF24]"
        >
            <svg
                viewBox="0 0 12 12"
                fill="none"
                className="h-2.5 w-2.5 text-white"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M4.75 3.25L7.5 6L4.75 8.75"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </span>
    );
}

function CheckBadge() {
    return (
        <span
            aria-hidden="true"
            className="mt-[3px] flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full bg-[#FBBF24]"
        >
            <svg
                viewBox="0 0 12 12"
                fill="none"
                className="h-2.5 w-2.5 text-white"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M3.25 6.25L5.1 8.1L8.75 4.2"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </span>
    );
}

export default function page() {
    const crumbs = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products/" },
    ];
    return (
        <>
            <PageBanner image="/images/pages/about-banner.webp" title="Products" crumbs={crumbs} />
            <section className="w-full bg-white py-16">
                <div className="mx-auto container-site px-6 sm:px-10">
                    {/* Heading with Decorative Warm Gradient Circle */}
                    <div className="relative mb-10 flex items-center">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-7 -top-3.5 h-[88px] w-[88px] rounded-full"
                            style={{
                                background:
                                    'linear-gradient(135deg, #FBD38D 0%, #FDE68A 45%, rgba(255, 255, 255, 0) 88%)',
                            }}
                        />
                        <h2 className="relative z-10 text-[28px] font-semibold tracking-[-0.02em] text-[#111827] sm:text-[32px]">
                            We fabricate and install these signs
                        </h2>
                    </div>

                    {/* Block 1: Two-Column Chevron List */}
                    <div className="grid grid-cols-1 gap-y-4 md:grid-cols-2 md:gap-x-10">
                        <ul className="space-y-4">
                            {chevronLeftItems.map((item, idx) => (
                                <li
                                    key={idx}
                                    className="flex items-start gap-3 text-[13.5px] leading-[1.68] text-[#6B7280]"
                                >
                                    <ChevronBadge />
                                    <span>{item.text}</span>
                                </li>
                            ))}
                        </ul>

                        <ul className="space-y-4">
                            {chevronRightItems.map((item, idx) => (
                                <li
                                    key={idx}
                                    className="flex items-start gap-3 text-[13.5px] leading-[1.68] text-[#6B7280]"
                                >
                                    <ChevronBadge />
                                    <span>{item.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Block 2: Indented Plain Paragraph List */}
                    <div className="mt-11 space-y-4 pl-0 md:pl-7">
                        {plainParagraphItems.map((paragraph, idx) => (
                            <p
                                key={idx}
                                className="text-[13.5px] leading-[1.68] text-[#6B7280]"
                            >
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    {/* Block 3: Two-Column Checkmark List */}
                    <div className="mt-12 grid grid-cols-1 gap-y-4 md:grid-cols-2 md:gap-x-10">
                        <ul className="space-y-4">
                            {checkLeftItems.map((item, idx) => (
                                <li
                                    key={idx}
                                    className="flex items-start gap-3 text-[13.5px] leading-[1.68] text-[#6B7280]"
                                >
                                    <CheckBadge />
                                    <span>{item.text}</span>
                                </li>
                            ))}
                        </ul>

                        <ul className="space-y-4">
                            {checkRightItems.map((item, idx) => (
                                <li
                                    key={idx}
                                    className="flex items-start gap-3 text-[13.5px] leading-[1.68] text-[#6B7280]"
                                >
                                    <CheckBadge />
                                    <span>{item.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}