import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
export default function Footer() {
	return (
		<footer className="py-16 md:py-25 bg-[linear-gradient(to_bottom_right,#FFFFFF_22.81%,#F9FBFF_77.19%)]">
			<div className="container">
				<div className="flex flex-wrap my-[calc(0.5*_2.5rem)] pb-10">
					<div className="xl:w-3/12 w-full flex-[0_0_auto] px-[calc(0.5*_1.5rem)] max-w-full ">
						<div className="footer-logo">
							<Link href="#">
								<Image 
									src="/images/logo.svg"
									width={106}
									height={29}
									alt="Folio Port"
								/>
							</Link>
						</div>
					</div>
					<div className="sm:w-4/12 md:max-lg:w-4/12 lg:max-xl:w-3/12 xl:w-2/12 w-full flex-[0_0_auto] px-[calc(0.5*_1.5rem)] max-w-full">
						<div className="footer-links">
							<h6 className="font-medium text-[20px] pb-3">Company</h6>
							<ul className="list-none">
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">About Us</a>
								</li>
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">Our Blog</a>
								</li>
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">Customers</a>
								</li>
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">Community</a>
								</li>
							</ul>
						</div>
					</div>
					<div className="sm:w-4/12 md:max-lg:w-4/12 lg:max-xl:w-2/12 xl:w-2/12 w-full flex-[0_0_auto] px-[calc(0.5*_1.5rem)] max-w-full">
						<div className="footer-links">
							<h6 className="font-medium text-[20px] pb-3">Product</h6>
							<ul className="list-none">
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">Integration</a>
								</li>
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">Lates Updates</a>
								</li>
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">Pricing</a>
								</li>
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">Help Center</a>
								</li>
							</ul>
						</div>
					</div>
					<div className="sm:w-4/12 md:max-lg:w-4/12 lg:max-xl:w-3/12 xl:w-2/12 w-full flex-[0_0_auto] px-[calc(0.5*_1.5rem)] max-w-full">
						<div className="footer-links">
							<h6 className="font-medium text-[20px] pb-3">Legal</h6>
							<ul className="list-none">
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">Integration</a>
								</li>
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">Lates Updates</a>
								</li>
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">Pricing</a>
								</li>
								<li>
									<a href="" className="block text-md font-medium hover:opacity-80 transition-all text-footer-menu-color py-2 px-0">Help Center</a>
								</li>
							</ul>
						</div>
					</div>
					<div className="sm:w-10/12 md:max-lg:w-8/12 lg:w-4/12 xl:w-3/12 w-full flex-[0_0_auto] px-[calc(0.5*_1.5rem)] max-w-full ">
						<div className="form-widget ">
							<h6 className="font-medium text-[20px] pb-3">Follow the latest</h6>
							<form action="">
								<div className="grid grid-cols-1">
									<div className="sm:col-span-4">
										<div className="relative">
											<input id="email" type="email" name="email" placeholder="Email Address" className="block w-full rounded-md bg-white px-4 py-3 pr-12 text-md text-foreground outline-1 -outline-offset-1 outline-gray-300 placeholder:text-placeholder-color focus:outline-1 focus:-outline-offset-2 focus:outline-primary transition focus:transition-all" />
											<button type="submit" className="absolute top-0 flex items-center justify-center bottom-0 right-0 mr-2 mt-auto mb-auto w-[40px] h-[40px] cursor-pointer hover:opacity-80 transition-all">
												<FontAwesomeIcon icon="arrow-right" className="text-[20px] text-primary" />
												
											</button>
										</div>
									</div>
								</div>
							</form>
						</div>
					</div>
				</div>
				<div className="grid md:grid-cols-2 gap-3 border-t-1 border-border-color py-8">
					<div className="text-[#777777] text-center md:text-left">
						<p>© {new Date().getFullYear()} FolioPort. All rights reserved.</p>
					</div>
					<div className="social-linsk flex gap-2 content-end justify-center md:justify-end text-center md:text-left">
						<a href="">
							<FontAwesomeIcon icon={["fab", "facebook"]} className="text-[16px] text-[#777777] hover:text-foreground" />
						</a>
						<a href="">
							<FontAwesomeIcon icon={["fab", "twitter"]} className="text-[16px] text-[#777777] hover:text-foreground" />
						</a>
						<a href="">
							<FontAwesomeIcon icon={["fab", "linkedin"]} className="text-[16px] text-[#777777] hover:text-foreground" />
						</a>
						<a href="">
							<FontAwesomeIcon icon={["fab", "instagram"]} className="text-[16px] text-[#777777] hover:text-foreground" />
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
}
