"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";

export default function Contact() {
	return (
		<section className="py-20 bg-white">
			<div className="container">

				{/* Heading */}
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					className="text-center mb-15 text-4xl md:text-5xl font-bold leading-tight"
				>
					Questions? Let's Talk
				</motion.h2>

				{/* Form */}
				<div className="grid grid-cols-6 gap-4">
					<div className="col-span-4 col-start-2">
						<motion.form
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.15 }}
							viewport={{ once: true }}
							className="bg-white text-black space-y-6 w-full"
						>
							<div className="grid md:grid-cols-2 gap-6">
								<div>
									<label className="text-sm font-medium">Name</label>
									<input
										type="text"
										className="w-full mt-2 px-4 py-4 rounded-lg bg-gray-100 focus:ring-2 ring-primary outline-none"
										placeholder="Your name"
									/>
								</div>

								<div>
									<label className="text-sm font-medium">Email</label>
									<input
										type="email"
										className="w-full mt-2 px-4 py-4 rounded-lg bg-gray-100 focus:ring-2 ring-primary outline-none"
										placeholder="Your email"
									/>
								</div>
							</div>

							<div>
								<label className="text-sm font-medium">Subject</label>
								<input
									type="text"
									className="w-full mt-2 px-4 py-4 rounded-lg bg-gray-100 focus:ring-2 ring-primary outline-none"
									placeholder="What is this about?"
								/>
							</div>

							<div>
								<label className="text-sm font-medium">Message</label>
								<textarea
									rows={6}
									className="w-full mt-2 px-4 py-4 rounded-lg bg-gray-100 focus:ring-2 ring-primary outline-none"
									placeholder="Write your message..."
								></textarea>
							</div>

							<motion.button
								whileHover={{ scale: 1.03 }}
								whileTap={{ scale: 0.97 }}
								className="w-full bg-primary hover:bg-primary-dark cursor-pointer text-white font-semibold px-6 py-3 rounded-[100px] transition"
							>
								Send Message
							</motion.button>
						</motion.form>
					</div>
				</div>



				{/* Contact Info */}
				<div className="grid grid-cols-6 gap-4">
					<div className="col-span-4 col-start-2">
						<div className="mt-20 grid lg:grid-cols-3 gap-10 text-center md:text-left place-items-center">
							{/* Contact Info */}
							<div>
								<h3 className="text-xl font-semibold mb-2">Contact Information</h3>
								<p className="text-gray-600 text-sm leading-relaxed">
									We've grown up with the internet revolution,
									and we know how to deliver on its potential.
								</p>
							</div>

							{/* Location */}
							<div>
								<div className="flex  md:justify-start  gap-3 mb-2">
									<div className="w-10 h-10 border border-blue-600 rounded-full flex items-center justify-center">
										<FontAwesomeIcon icon={faLocationDot} className="text-blue-600 text-xl" />
									</div>
									<h3 className="text-xl font-semibold">Location</h3>
								</div>

								<p className="text-gray-600 text-sm leading-relaxed">
									1712 Down Street Monmouth Alex <br />
									Junction, Florida 0852
								</p>
							</div>

							{/* Phone */}
							<div>
								<div className="flex justify-center md:justify-start items-center gap-3 mb-2">
									<div className="w-10 h-10 border border-purple-600 rounded-full flex items-center justify-center">
										<FontAwesomeIcon icon={faPhone} className="text-purple-600 text-xl" />
									</div>
									<h3 className="text-xl font-semibold">Phone</h3>
								</div>

								<p className="text-gray-600 text-sm leading-relaxed">
									+12 35 35783, +23 586 2254 <br />
									info@gmail.com, demo@item.com
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Tailwind custom utility for inputs */}
			{/* <style jsx>{`
				.input-box {
					@apply w-full bg-gray-100 rounded-full px-6 py-4 focus:outline-none;
				}
			`}</style> */}
		</section>
	);
}
