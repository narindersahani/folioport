"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export default function RecentNews() {
    const cards = [
        {
            image: "/images/blog-1.jpg",
            title: "Designing for Tomorrow: Trends Shaping the Digital Experience",
            desc: "A quick look at the newest UI/UX patterns influencing modern product design.",
        },
        {
            image: "/images/blog-2.jpg",
            title: "How Smart Research Drives Better Creative Decisions",
            desc: "Discover why strong insights lead to stronger design outcomes.",
        },
        {
            image: "/images/blog-3.jpg",
            title: "The Rise of Minimal Aesthetics in Product Interfaces",
            desc: "Exploring why simple, clean layouts are dominating today’s digital world.",
        },
    ];

    return (
        <section className="p-0 bg-[#FAFAFA]">
            <div className="container">
                <div className="py-20 w-full ">

                    <motion.h2
                        initial={{ opacity: 0, y: 30, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="text-4xl md:text-5xl font-bold mb-4 text-left"
                    >
                        Articles & Resources
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 25, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.9,
                            delay: 0.1,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="mb-12 text-gray-600"
                    >
                        Our blog brings together a blend of industry knowledge, creative exploration,
                        and real-world case studies. Each article is carefully written to offer value,
                        spark new ideas, and guide you through the ever-evolving digital landscape.
                    </motion.p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full">
                        {cards.map((card, index) => (
                            <motion.div
                                key={index}
                                layout={false}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                    delay: index * 0.15,
                                }}
                                className="bg-white rounded-3xl shadow-[0px_3px_10px_0px_rgba(28,47,80,.08)] overflow-hidden p-6 pb-10 hover:shadow-md transition-shadow"
                            >
                                {/* NO animation on image to remove flicker */}
                                <div className="w-full h-56 overflow-hidden rounded-xl mb-6">
                                    <img
                                        src={card.image}
                                        alt=""
                                        width="500"
                                        height="300"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                                    {card.title}
                                </h3>

                                <p className="text-gray-500 mb-6">{card.desc}</p>

                                
                                <motion.a
                                    whileHover={{ x: 5 }}
                                    transition={{ type: "spring", stiffness: 200 }}
                                    href="#"
                                    className="inline-flex items-center gap-2 text-primary font-semibold"
                                >
                                    Learn more{" "}
                                    <motion.span
                                        initial={{ rotate: 0 }}
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 3, ease: "linear" }}
                                    >
                                        <FontAwesomeIcon
                                            icon={faArrowRight}
                                            className="text-[14px] text-primary"
                                        />
                                    </motion.span>
                                </motion.a>

                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
