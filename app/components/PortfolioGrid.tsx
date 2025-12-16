"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
	{
		id: 1,
		title: "NFT Web Design",
		subtitle: "App Design",
		color: "bg-black",
		img: "/images/portfolio-1.png",
	},
	{
		id: 2,
		title: "Business Landing Page Design ",
		subtitle: "Web Design",
		color: "bg-black",
		img: "/images/portfolio-2.png",
	},
	{
		id: 3,
		title: "Ecom Landing Page Design",
		subtitle: "Web Design",
		color: "bg-black",
		img: "/images/portfolio-3.png",
	},
	// {
	// 	id: 4,
	// 	title: "NFT Fitness Gym",
	// 	subtitle: "Web Design",
	// 	color: "bg-black",
	// 	img: "/images/portfolio-4.png",
	// }
];

export default function PortfolioGrid() {
	return (
		<section className="py-30 px-6 bg-white">
			<div className="container">

				<motion.div 
					initial={{ opacity: 0, y: 30, scale: 0.98 }}
					whileInView={{ opacity: 1, y: 0, scale: 1 }}
					viewport={{ once: false, amount: 0.2 }}
					transition={{
						duration: 0.8,
						ease: [0.22, 1, 0.36, 1],
					}}
					className="mb-15">
					<h2 className="text-4xl md:text-5xl font-bold">Creative Work That Speaks for Itself</h2>
					<p className="text-gray-600 mt-3">
						Explore the projects that highlight our style, strategy, and design approach.
					</p>
				</motion.div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{projects.map((p, i) => (
						<motion.div
							key={p.id}
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: i * 0.1 }}

							whileHover={{ y: 0, scale: 1, zIndex: 9999 }}
							// transition={{ type: "spring", stiffness: 200, damping: 10 }}
							// viewport={{ once: false, amount: 0.8 }}
							className={``}
						>

							{/* Image Block - FIXED FIT */}
							<div className="rounded-xl bg-primary/10 px-6 relative overflow-hidden group cursor-pointer ">
								<div className="relative w-full px-3 h-[400px] overflow-hidden rounded-2xl- rounded-bl-2xl-rounded-br-2xl bg-white/10">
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
								<p className="text-primary text-sm pb-2">{p.subtitle}</p>
								<h3 className="text-xl font-semibold">{p.title}</h3>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
