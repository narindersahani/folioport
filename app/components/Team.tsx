"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const teamMembers = [
  {
    name: "Alex Thompson",
    role: "Creative Director",
    image: "/images/team5.jpg",
  },
  {
    name: "Sophia Turner",
    role: "Lead Developer",
    image: "/images/team2.jpg",
  },
  {
    name: "Ethan Maxwell",
    role: "Brand Strategist",
    image: "/images/team3.jpg",
  },
  {
    name: "Olivia Carter",
    role: "UI/UX Designer",
    image: "/images/team4.jpg",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-28 ">
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Meet the Team behind your <span className="md:block">brand's success</span>
        </motion.h2>

        {/* Team Grid */}
        <div className="grid xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {teamMembers.map((member, index) => (
            <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              type: "spring",
              stiffness: 90,
              damping: 18,
              delay: index * 0.12,
            }}
              className="p-6 rounded-xl border border-gray-200 hover:border-primary transition-all"
            >
              <div className="overflow-hidden mb-6">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={400}
                  height={400}
                  loading="eager"
                  className=" w-full h-60 object-cover hover:scale-105 transition-all duration-500"
                />
              </div>

              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-primary text-sm">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
