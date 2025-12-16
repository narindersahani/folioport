"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Swiper Core
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

// Styles
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
	{
		quote:
			"Awesome! Working with Aelirc has transformed our operations. The team is truly exceptional! Really we’re grateful & We're closing 40% on cold traffic.",
		name: "Drake Holloway",
		role: "CTO, Infinitum",
		image: "/images/avatar1.png",
	},
	{
		quote:
			"Awesome! Working with Aelirc has transformed our operations. The team is truly exceptional! Really we’re grateful & We're closing 40% on cold traffic.",
		name: "Natalie Kingston",
		role: "Managing Partner",
		image: "/images/avatar2.png",
	},
	{
		quote:
			"Awesome! Working with Aelirc has transformed our operations. The team is truly exceptional! Really we’re grateful & We're closing 40% on cold traffic.",
		name: "Liana Whitmore",
		role: "COO, Veridian",
		image: "/images/avatar1.png",
	},
	{
		quote:
			"Awesome! Working with Aelirc has transformed our operations. The team is truly exceptional! Really we’re grateful & We're closing 40% on cold traffic.",
		name: "Liana Whitmore",
		role: "COO, Veridian",
		image: "/images/avatar2.png",
	},
	{
		quote:
			"Awesome! Working with Aelirc has transformed our operations. The team is truly exceptional! Really we’re grateful & We're closing 40% on cold traffic.",
		name: "Liana Whitmore",
		role: "COO, Veridian",
		image: "/images/avatar1.png",
	},
];

export default function Testimonials() {
	return (
		<section className="pt-20 md:pt-40 pb-15 md:pb-30 relative bg-[#000]">
			<div className="absolute text-7xl md:text-[180px] z-10 top-0 mt-10 md:mt-0 text-center w-full font-bold overflow-hidden">
				<motion.div
					animate={{ 
						x: ["-4%", "8%", "-4%"],
						opacity: [0.8, 1, 0.8],
					 }}
					transition={{
						duration: 4,
						ease: "easeInOut",
						repeat: Infinity,
					}}
					viewport={{ once: false }}
					>
					Testimonial
				</motion.div>
			</div>
			<div className="container relative mx-auto px-6 md:px-12">
				{/* Heading Animation */}
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					viewport={{ once: true }}
					className="mb-12 md:mb-20 text-center"
				>
					<h2 className="text-4xl md:text-5xl font-bold text-white relative z-20">
						What Our Clients Say
					</h2>
				</motion.div>

				{/* Swiper */}
				<Swiper
					modules={[Pagination, Autoplay]}
					pagination={{ el: ".custom-pagination", clickable: true }}
					autoplay={{ delay: 3500 }}
					loop={true}
					spaceBetween={20}

					breakpoints={{
						0: { slidesPerView: 1 },
						640: { slidesPerView: 1 },
						1024: { slidesPerView: 2 },
						1280: { slidesPerView: 3 },
					}}
					className="pb-12"
				>
					{testimonials.map((item, i) => (
						<SwiperSlide key={i}>
							<motion.div
								initial={{ opacity: 0, y: 0 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5 }}
								viewport={{ once: true }}
								className="rounded-xl p-8 bg-white transition-all duration-300 h-full"
							>
								{/* Quote icon */}
								<div className="mb-4">
									<div className="w-8 h-8 rounded-full flex items-center justify-center">
										<span className="text-primary/50 text-4xl leading-4">”</span>
									</div>
								</div>

								{/* Quote */}
								<p className="text-foreground leading-relaxed mb-6">
									{item.quote}
								</p>

								{/* User */}
								<div className="flex items-center gap-4 mt-auto">
									<Image
										src={item.image}
										alt={item.name}
										width={50}
										height={50}
										className="rounded-full"
									/>
									<div>
										<h4 className="text-lg font-semibold text-gray-900">
											{item.name}
										</h4>
										<p className="text-sm text-gray-500">{item.role}</p>
									</div>
								</div>
							</motion.div>
						</SwiperSlide>
					))}
				</Swiper>
				{/* place this outside the swiper wrapper so it's not clipped */}
  				<div className="custom-pagination md:mt-6 mt-2 flex justify-center"></div>
			</div>
		</section>
	);
}
