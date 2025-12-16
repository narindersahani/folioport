"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function SectionWithImage() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "0%"]);

  return (
    <section ref={ref} className="relative w-full h-[80vh] overflow-hidden">

      {/* Background image + animation */}
      <motion.div
        style={{
          scale,
          opacity,
          y,
          backgroundImage: "url('/images/section-full-bg-img.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="absolute inset-0"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      
    </section>
  );
}
