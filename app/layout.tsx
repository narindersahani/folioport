import "./globals.css";
import "./lib/fontawesome";
import { Inter } from "next/font/google";
import Header from "./components/Header";
import Footer from "./components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
	title: "Narinder – Frontend Developer Portfolio",
	description: "Professional portfolio built with Next.js 16 and Tailwind CSS.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className="scroll-smooth">
			<body className={`${inter.className} bg-white text-white`}>
				<Header />
				<main className="min-h-[80vh]">{children}</main>
				<Footer />
			</body>
		</html>
	);
}
