"use client";

import { motion } from "framer-motion";
import Link from "next/link";
export default function Hero() {
  return (
    <section className="relative flex items-center justify-center  px-6 overflow-hidden pt-18 pb-15">
        <div className="container">
            {/* light glow animation */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.8, 1, 0.8] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute w-[400px] h-[400px] bg-primary/20 blur-[100px] rounded-full -top-10 -left-10"
            ></motion.div>

            <div className="relative z-10 text-left">
                <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-5xl sm:text-7xl font-bold leading-[80px]"
                >
                Your Brand Deserves Better. <span className="text-primary block">We Make It Happen.</span>
                </motion.h1>

                <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="mt-4 text-lg text-foreground max-w-xl "
                >
                Transforming ideas into stunning visual stories with bold creativity & modern strategy.
                </motion.p>

                <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="mt-8 flex items-center  gap-4"
                >
                    <Link href="/contact" className="px-6 py-3 bg-primary hover:bg-primary-dark text-white transition rounded-[100px] font-medium">
                        Get Started
                    </Link>

                    <Link href="/portfolio" className="px-6 py-3 border border-dark text-md text-slate-700 hover:text-primary hover:bg-slate-100 transition rounded-[100px] font-medium">
                        View Portfolio
                    </Link>
                </motion.div>
            </div>

            {/* floating shapes animation */}
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: [0, -20, 0], opacity: 0.3 }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-10 right-10 w-24 h-24 border border-primary rounded-2xl"
            ></motion.div>
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: [0, -20, 0], opacity: 0.3 }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-5 right-20 w-20 h-20 border border-gray-400 rounded-2xl"
            ></motion.div>
        </div>
    </section>
  );
}
