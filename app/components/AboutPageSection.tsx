"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb, faChartLine, faCode, faBullhorn, faLayerGroup, faAward } from '@fortawesome/free-solid-svg-icons';
import Team from "./Team";
export default function About() {
	const services = [
		{
			icon: faChartLine,
			title: "Product Strategy",
			desc: "We analyze your goals and transform ideas into structured, scalable digital strategies that bring clarity and direction.",
		},
		{
			icon: faLightbulb,
			title: "UX/UI Design",
			desc: "We analyze your goals and transform ideas into structured, scalable digital strategies that bring clarity and direction.",
		},
		{
			icon: faBullhorn,
			title: "Responsive Frontend Development",
			desc: "We analyze your goals and transform ideas into structured, scalable digital strategies that bring clarity and direction.",
		},
		{
			icon: faCode,
			title: "Full‑Stack Web Development",
			desc: "We analyze your goals and transform ideas into structured, scalable digital strategies that bring clarity and direction.",
		},
		{
			icon: faAward,
			title: "Brand Identity & Visual Systems",
			desc: "We analyze your goals and transform ideas into structured, scalable digital strategies that bring clarity and direction.",
		},
		{
			icon: faLayerGroup,
			title: "Performance & Optimization",
			desc: "We analyze your goals and transform ideas into structured, scalable digital strategies that bring clarity and direction.",
		},
	];
	return (
		<>
		<section className="text-black">
			{/* Hero Section */}
			<div className="container mx-auto px-6 pt-18 pb-15">
				<motion.h1
					 initial={{ y: 30, opacity: 0 }}
					 animate={{ y: 0, opacity: 1 }}
					 transition={{ duration: 0.8 }}
					className="text-5xl md:text-7xl font-bold leading-tight"
				>
					We Build Digital Experiences
					<span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary/80 to-primary">
						that Shape the Future
					</span>
				</motion.h1>

				<motion.p
					initial={{ y: 30, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 1, delay: 0.2 }}
					className="mt-6 text-lg text-foreground md:text-xl "
				>
					We craft innovative digital experiences that leave a lasting impact.
					Our designs and solutions combine creativity, technology, and strategy.
					From websites to apps, we help brands connect, engage, and grow.
					Together, we build the future of digital, one experience at a time.
				</motion.p>
			</div>

			{/* Stats Section */}
			<div className="container px-6 pb-24">
				<div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
					{[
						["120+", "Projects Delivered"],
						["40%", "Avg. Conversion Lift"],
						["8+", "Years of Experience"],
					].map(([num, label], i) => (
						<motion.div
							key={i}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: i * 0.1 }}
						>
							<h3 className="text-5xl font-bold">{num}</h3>
							<p className="text-gray-400 mt-2">{label}</p>
						</motion.div>
					))}
				</div>
			</div>

			<div className="py-24 w-full bg-[#FAFAFA]">
				<div className="max-w-6xl mx-auto px-6">
					<motion.h2
						initial={{ opacity: 0, y: 40 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="text-4xl md:text-5xl text-center font-bold text-gray-900 mb-4"
					>
						We help businesses grow <span className="md:block">with modern digital solutions</span>
					</motion.h2>

					<motion.p
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.2 }}
						className="text-gray-500 max-w-2xl text-center mx-auto mb-16"
					>
						From strategy to execution, we build solutions that elevate your online presence.
					</motion.p>


					<div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12 mt-10">
						{services.map((service, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 40 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: index * 0.1 }}
								className="flex gap-4 items-start"
							>
								<div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-[100px] bg-blue-50 text-primary">
									<FontAwesomeIcon icon={service.icon} className="text-2xl" />
								</div>


								<div>
									<h3 className="text-lg font-semibold text-gray-900 mb-1">{service.title}</h3>
									<p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</section>
		<Team/>
		</>
	);
}
