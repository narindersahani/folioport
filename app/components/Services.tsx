"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendUp, faCode, faWandMagicSparkles, faChartSimple, IconDefinition } from "@fortawesome/free-solid-svg-icons";

import { motion } from "framer-motion";


export interface ServiceItem {
	title: string;
	icon: IconDefinition; // <-- IMPORTANT
	desc: string;
}

export const services: ServiceItem[] = [
	{
		title: "Brand Strategy",
		icon: faArrowTrendUp,
		desc: "Brand identity design is the base to success whether you breathe online or offline.",
	},
	{
		title: "Web Development",
		icon: faCode,
		desc: "Brand identity design is the base to success whether you breathe online or offline.",
	},
	{
		title: "UI/UX Design",
		icon: faWandMagicSparkles,
		desc: "Brand identity design is the base to success whether you breathe online or offline.",
	},
	{
		title: "Digital Marketing",
		icon: faChartSimple,
		desc: "Brand identity design is the base to success whether you breathe online or offline.",
	},
];



export default function Services() {
	return (
		<section className="py-20 px-6">
			<div className="container">

				{/* heading */}
				<div className="mb-10">
					<motion.h1
						initial={{ opacity: 0.9, y: 50 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, ease: "easeIn" }}
						viewport={{ once: false, amount: 0.2 }}
						className="text-4xl md:text-5xl font-bold leading-tight"
						>
							We Create Digital Experiences That <br />
							<span className="text-primary">Grow Your Business</span>
					</motion.h1>
				</div>

				{/* outer frame */}
				<motion.div
					initial={{ opacity: 0.9, y: 50 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, ease: "easeOut" }}
					viewport={{ once: false, amount: 0.2}}
					className="py-6"
				>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
						{services.map((item, i) => (

							<motion.div
								key={i}
								whileHover={{ y: -5, scale: 1.02 }}
								transition={{ type: "spring", stiffness: 200, damping: 10 }}
								viewport={{ once: false, amount: 0.8 }}
								className="bg-white border relative border-gray-200 rounded-lg p-8 "
							>
								{/* icon */}
								<div className="text-[90px] z-10 font-bold absolute right-0 top-0 mt-3 right-3.5 leading-[100px] text-[#F7F6F6]">
									0{i+1}
								</div>
								<div className="mb-10 z-20 relative">
									<FontAwesomeIcon icon={item.icon} className="text-dark text-3xl font-normal" />
								</div>
								<div>
										{/* title */}
									<h3 className="font-bold text-xl mb-2">{item.title}</h3>

									{/* description */}
									<p className="text-gray-600 text-sm leading-relaxed mb-4">
										{item.desc}
									</p>

									{/* view details */}
									<button className="flex items-center gap-2 text-sm font-medium text-black underline hover:text-primary cursor-pointer transition">
										View details
										{/* <ArrowUpRight size={14} /> */}
									</button>
								</div>
							</motion.div>
						))}
						
					</div>
				</motion.div>
			</div>
		</section>
	);
}
