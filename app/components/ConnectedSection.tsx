"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faEnvelope,
	faPhone,
	faLocationDot,
} from "@fortawesome/free-solid-svg-icons";

export default function ConnectedSection() {
	return (
		<section className="space-y-8 py-20 ">
			<div className="container mx-auto items-center lg:px-12 grid lg:grid-cols-2 gap-16">
				
				{/* LEFT SIDE — CONTACT DETAILS */}
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					viewport={{ once: true }}
					className=""
				>
					<h2 className="text-4xl mb-4 md:text-5xl font-bold">
						Let's Get <span className="">Connected</span>
					</h2>

					<p className="text-foreground max-w-md leading-relaxed">
						Have an idea or project?
						Reach out—we’d love to help you build something extraordinary.
					</p>

					<div className="space-y-6 mt-10">
						
						{/* EMAIL */}
						<div className="flex items-center gap-4">
							<div className="p-4 bg-primary/4 rounded-4xl">
								<FontAwesomeIcon
									icon={faEnvelope}
									className="text-primary text-xl"
								/>
							</div>
							<div>
								<p className="text-gray-700 text-sm">Email</p>
								<p className="font-semibold">hello@folioport.com</p>
							</div>
						</div>

						{/* PHONE */}
						<div className="flex items-center gap-4">
							<div className="p-4 bg-primary/4 rounded-4xl">
								<FontAwesomeIcon
									icon={faPhone}
									className="text-primary text-xl"
								/>
							</div>
							<div>
								<p className="text-gray-700 text-sm">Phone</p>
								<p className="font-semibold">+11 12345 67890</p>
							</div>
						</div>

						{/* LOCATION */}
						<div className="flex items-center gap-4">
							<div className="p-4 bg-primary/4 rounded-4xl">
								<FontAwesomeIcon
									icon={faLocationDot}
									className="text-primary text-xl"
								/>
							</div>
							<div>
								<p className="text-gray-900 text-sm">Location</p>
								<p className="font-semibold text-md">123 Park Avenue, New York</p>
							</div>
						</div>

					</div>
				</motion.div>

				{/* RIGHT SIDE — CONTACT FORM */}
                <div className="flex items-center bg-white">
                    <motion.form
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        viewport={{ once: true }}
                        className="bg-white p-8 text-black space-y-6 w-full"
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
		</section>
	);
}
