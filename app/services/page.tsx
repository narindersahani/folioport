"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faArrowTrendUp,
	faCode,
	faWandMagicSparkles,
	faChartSimple,
} from "@fortawesome/free-solid-svg-icons";

export default function ServicesPage() {
	const services = [
		{
			title: "Brand Strategy",
			icon: faArrowTrendUp,
			desc: "We develop strategic brand identities that help you stand out and build trust with your audience.",
		},
		{
			title: "Web Development",
			icon: faCode,
			desc: "Responsive, fast, and modern websites built using the latest technology and best practices.",
		},
		{
			title: "UI/UX Design",
			icon: faWandMagicSparkles,
			desc: "Intuitive user interfaces and seamless experiences crafted to boost user engagement.",
		},
		{
			title: "Digital Marketing",
			icon: faChartSimple,
			desc: "Result-driven digital strategies that help your business grow, attract leads, and boost conversions.",
		},
	];

	const capabilities = [
		{
			title: "Design",
			items: [
				"UI/UX Design",
				"Branding Design",
				"Web Design",
				"Graphics Design",
				"3D Art",
			],
		},
		{
			title: "Tech",
			items: [
				"Web Development",
				"Software Development",
				"Quality Assurance",
				"Mobile App",
				"iOS App Development",
				"Technical Support",
				"Quality Assurance",
			],
		},
		{
			title: "Marketing",
			items: [
				"Digital Marketing",
				"Email Marketing",
				"Content Marketing",
				"Video Production",
				"Marketing Automation",
				"Affiliate Marketing",
				"SEO Optimized",
			],
		},
	];

	return (
		<section className="py-24 px-6 bg-white">
			<div className="container">

				{/* =======================
					HERO HEADING
				==========================*/}
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7, ease: "easeOut" }}
					className="max-w-3xl mb-16"
				>
					<h1 className="text-4xl md:text-5xl font-bold leading-tight">
						Our Services Designed
						<br />
						<span className="text-primary">To Transform Your Business</span>
					</h1>
					<p className="text-gray-600 mt-4 text-lg">
						We craft digital solutions that help your brand grow, thrive, and stay ahead.
						From strategy to execution — we bring ideas to life.
					</p>
				</motion.div>

				{/* =======================
					SERVICES GRID
				==========================*/}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
	{services.map((item, i) => (
		<motion.div
			key={i}
			variants={{
				hidden: { opacity: 0, y: 20 },
				show: { opacity: 1, y: 0 },
			}}
			initial="hidden"
			whileInView="show"
			viewport={{ once: true, amount: 0.2 }}
			transition={{
				duration: 0.5,
				ease: "easeOut",
				delay: i * 0.08,
			}}
			whileHover={{
				scale: 1.03,
				transition: { duration: 0.25, ease: "easeOut" },
			}}
			className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden"
		>
			{/* Soft number background */}
			<div className="absolute text-[90px] font-bold text-gray-100 right-4 top-2 select-none">
				0{i + 1}
			</div>

			{/* Icon */}
			<div className="mb-8 relative z-10">
				<FontAwesomeIcon
					icon={item.icon}
					className="text-primary text-4xl"
				/>
			</div>

			{/* Title */}
			<h3 className="text-xl font-semibold mb-3 relative z-10">
				{item.title}
			</h3>

			{/* Description */}
			<p className="text-gray-600 text-sm leading-relaxed relative z-10 mb-6">
				{item.desc}
			</p>

			{/* Button */}
			<button className="relative z-10 text-sm font-medium text-black underline hover:text-primary">
				View Details
			</button>
		</motion.div>
	))}
</div>


				{/* =======================
					NEW CAPABILITIES SECTION (YOUR SCREENSHOT DESIGN)
				==========================*/}
				<div className="mt-24">
					<motion.h2
						initial={{ opacity: 0, y: 40 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.7 }}
						className="text-4xl md:text-5xl font-bold text-center mb-6"
					>
						Our capabilities
					</motion.h2>

					<motion.p
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.7, delay: 0.2 }}
						className="text-center text-gray-600 max-w-2xl mx-auto mb-16"
					>
						We specialize in delivering cutting-edge strategies, unparalleled creativity,
						and seamless execution.
					</motion.p>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-10">
						{capabilities.map((block, i) => (
							<motion.div
								key={i}
								initial={{ opacity: 0, y: 40 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: i * 0.15 }}
								className="bg-white border border-gray-200 rounded-3xl p-10 shadow-sm hover:shadow-lg transition duration-300"
							>
								<h3 className="text-2xl font-bold mb-6">{block.title}</h3>
								<ul className="space-y-4 text-gray-700">
									{block.items.map((item, index) => (
										<li key={index} className="text-lg">• {item}</li>
									))}
								</ul>
							</motion.div>
						))}
					</div>
				</div>

				{/* =======================
					CTA SECTION
				==========================*/}
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
					className="mt-20 bg-black text-white rounded-3xl p-12 md:p-20 text-center"
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-4">
						Ready to Grow Your Brand?
					</h2>
					<p className="text-gray-300 max-w-2xl mx-auto mb-8">
						Let’s build something extraordinary together. Get in touch and start
						your next project today.
					</p>
					<a
						href="/contact"
						className="inline-block bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-dark transition"
					>
						Let's Talk
					</a>
				</motion.div>

			</div>
		</section>
	);
}
