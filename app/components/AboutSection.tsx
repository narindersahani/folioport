"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
export default function AboutSection() {
	return (
		<section className="relative py-24 overflow-hidden bg-[#FAFAFA]">

			{/* top left floating circle */}
			<motion.div
				initial={{ scale: 1, opacity: 0, x: -40 }}
				whileInView={{ scale: 1, opacity: 1, x: 0 }}
				viewport={{ once: false, amount: 0.4 }}
				transition={{
					duration: 2,
					ease: "easeInOut"
				}}
				className="absolute top-4 left-4 w-10 h-10 bg-primary/30 rounded-full z-30"
			/>

			{/* top right two circles */}
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.4 }}
				transition={{ delay: 0.5 }}
				className="absolute top-6 right-8 flex gap-3"
			>
				{/* Small circle */}
				<motion.div
					animate={{ scale: [1, 1.2, 1] }}
					transition={{
						duration: 2,
						repeat: Infinity,
						ease: "easeInOut"
					}}
					className="w-10 h-10 bg-teal-500 rounded-full"
				/>

				{/* Bigger circle */}
				<motion.div
					animate={{ scale: [1, 1.25, 1] }}
					transition={{
						duration: 2.5,
						repeat: Infinity,
						ease: "easeInOut"
					}}
					className="w-12 h-12 bg-sky-500/50 rounded-full"
				/>
			</motion.div>



			<div className="container mx-auto px-6 md:px-10">
				<div className="grid md:grid-cols-2 gap-10 items-center">

					{/* IMAGES */}
					<div className="flex relative gap-3">

						{/* left image */}
						<motion.div
							initial={{ opacity: 0, scale: 0.9, y: 80 }}
							whileInView={{ opacity: 1, scale: 1, y: 0 }}
							viewport={{ once: false, amount: 0.4 }}
							transition={{ duration: 0.7 }}
							className="w-1/2"
						>
							<Image
								src="/images/office-1.png"
								alt="Team work"
								width={600}
								height={800}
								className="rounded-xl object-cover w-full h-full -mt-12"
							/>
						</motion.div>

						{/* right image */}
						<motion.div
							initial={{ opacity: 0, scale: 0.9, y: 60 }}
							whileInView={{ opacity: 1, scale: 1, y: 0 }}
							viewport={{ once: false, amount: 0.4 }}
							transition={{ duration: 0.8 }}
							className="w-1/2"
						>
							<Image
								src="/images/office-2.png"
								alt="Creative discussion"
								width={600}
								height={800}
								className="rounded-xl object-cover w-full h-full"
							/>
						</motion.div>

						{/* dotted circle bottom-left */}
						<motion.div
							initial={{ opacity: 0 }}
							whileInView={{ opacity: 1 }}
							viewport={{ once: true, amount: 0.4 }}
							animate={{ rotate: [0, 360] }}
							transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
							className="absolute -bottom-0 -left-10 w-20 h-20 border-2 border-dashed border-primary rounded-full"
						/>
					</div>

					{/* TEXT CONTENT */}
					<motion.div
						initial={{ opacity: 0, x: 200 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: false, amount: 0.3 }}
						transition={{ duration: 0.8 }}
						className="pr-6"
					>
						<h2 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
							We turn simple ideas <br />
							into powerful brand <br />
							experiences.
						</h2>

						<p className="text-gray-600 leading-relaxed mb-6">
							We believe great brands are built on clarity, creativity,
							and purpose. By understanding your vision and simplifying
							your message, we craft visual and digital experiences that feel
							authentic, modern, and unforgettable.
						</p>

						{/* learn more animation */}
						<motion.a
							whileHover={{ x: 5 }}
							transition={{ type: "spring", stiffness: 200 }}
							href="#"
							className="inline-flex items-center gap-2 text-primary font-semibold"
						>
							Learn more about me{" "}
							<motion.span
								transition={{ duration: 3, ease: "linear" }}
							>
								<FontAwesomeIcon
									icon={faArrowRight}
									className="text-[14px] text-primary"
								/>
							</motion.span>
						</motion.a>
					</motion.div>

				</div>
			</div>
			
		</section>
	);
}
