"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
    {
        id: 1,
        title: "NFT Web Design",
        subtitle: "App Design",
        category: "app",
        img: "/images/portfolio-1.png",
    },
    {
        id: 2,
        title: "Business Landing Page Design",
        subtitle: "Web Design",
        category: "web",
        img: "/images/portfolio-2.png",
    },
    {
        id: 3,
        title: "Ecom Landing Page Design",
        subtitle: "Web Design",
        category: "web",
        img: "/images/portfolio-3.png",
    },
    {
        id: 4,
        title: "Dashboard UI Concept",
        subtitle: "UI/UX",
        category: "uiux",
        img: "/images/portfolio-4.png",
    },
];

// Filter Tabs
const filters = [
    { label: "All", value: "all" },
    { label: "Web Design", value: "web" },
    { label: "App Design", value: "app" },
    { label: "UI / UX", value: "uiux" },
];

export default function PortfolioGrid() {
    const [active, setActive] = useState("all");

    const filtered =
        active === "all"
            ? projects
            : projects.filter((p) => p.category === active);

    return (
        <section className="px-6 bg-white pt-18 pb-15">
            <div className="container">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-10"
                >
                    <h2 className="text-4xl md:text-5xl font-bold">
                        Creative Work That Speaks for Itself
                    </h2>
                    <p className="text-gray-600 mt-3">
                        Explore the projects that highlight our style, strategy, and design approach.
                    </p>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-3 mb-10">
                    {filters.map((f) => (
                        <button
                            key={f.value}
                            onClick={() => setActive(f.value)}
                            className={`px-5 py-2 rounded-full border text-sm md:text-base transition-all duration-300 
								${active === f.value ? "bg-black text-white" : "bg-white text-black hover:bg-black hover:text-white"}`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Portfolio Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {filtered.map((p, i) => (
                            <motion.div
                                key={p.id}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                className=""
                            >

                                {/* Image Block */}
                                <div className="rounded-xl bg-primary/10 px-6 relative overflow-hidden group cursor-pointer">
                                    <div className="relative w-full px-3 h-[400px] overflow-hidden rounded-2xl bg-white/10">
                                        <Image
                                            src={p.img}
                                            alt={p.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </div>
                                </div>

                                {/* Title Block */}
                                <div className="mb-4 py-6 transition-all duration-500 group-hover:-translate-y-2">
                                    <p className="text-primary text-md pb-2">{p.subtitle}</p>
                                    <h3 className="text-xl font-semibold">{p.title}</h3>
                                </div>

                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
