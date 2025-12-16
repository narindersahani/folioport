"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Header() {
	const [open, setOpen] = useState(false);
	const pathname = usePathname();

	// Active class utility
	const isActive = (path: string) =>
		pathname === path ? "text-primary bg-slate-100 font-semibold" : "text-slate-700";

	return (
		<header className="bg-white text-gray-800">
			<div className="container mx-auto">
				<div className="py-8 flex justify-between items-center sticky top-0 z-50">

					{/* Logo */}
					<div className="logo">
						<Link href="/" className="text-2xl font-bold text-primary">
							<Image
								src="/images/logo.svg"
								width={106}
								height={29}
								alt="Folio Port"
							/>
						</Link>
					</div>

					{/* Main Menu */}
					<nav className={`${open ? "block" : "hidden"} main-menu md:block`}>
						<ul className="md:flex md:space-x-3 justify-center items-center">

							<li>
								<Link
									href="/"
									className={`rounded-lg px-3 py-2 font-medium text-[17px] hover:text-primary hover:bg-slate-100 ${isActive("/")}`}
								>
									Home
								</Link>
							</li>

							<li>
								<Link
									href="/about"
									className={`rounded-lg px-3 py-2 font-medium text-[17px] hover:text-primary hover:bg-slate-100 ${isActive("/about")}`}
								>
									About
								</Link>
							</li>

							<li>
								<Link
									href="/services"
									className={`rounded-lg px-3 py-2 font-medium text-[17px] hover:text-primary hover:bg-slate-100 ${isActive("/services")}`}
								>
									Services
								</Link>
							</li>

							<li>
								<Link
									href="/portfolio"
									className={`rounded-lg px-3 py-2 font-medium text-[17px] hover:text-primary hover:bg-slate-100 ${isActive("/portfolio")}`}
								>
									Portfolio
								</Link>
							</li>

							<li>
								<Link
									href="/contact"
									className={`rounded-lg px-3 py-2 font-medium text-[17px] hover:text-primary hover:bg-slate-100 ${isActive("/contact")}`}
								>
									Contact
								</Link>
							</li>

						</ul>
					</nav>

					<div>
						<a
							href="#"
							className="w-full block bg-primary hover:bg-primary-dark cursor-pointer text-white font-semibold px-6 py-3 rounded-[100px] transition"
						>
							Get Started
						</a>
					</div>

					{/* Mobile Menu Button */}
					<button
						onClick={() => setOpen(!open)}
						className="md:hidden text-2xl text-slate-700"
					>
						☰
					</button>

				</div>
			</div>
		</header>
	);
}
