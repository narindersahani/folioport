import Hero from "./components/Hero";
import Services from "./components/Services";
import SectionWithImage from "./components/SectionWithImage";
import AboutSection from "./components/AboutSection";
import PortfolioGrid from "./components/PortfolioGrid";
import RecentNews from "./components/RecentNews";
import Testimonials from "./components/Testimonials";
import ConnectedSection from "./components/ConnectedSection";
import Team from "./components/Team";
export default function HomePage() {
	return (
	  	<>
			<Hero/>
			<SectionWithImage/>
			<Services/>
			<AboutSection/>
			
			<PortfolioGrid/>
			<Testimonials/>
			<Team/>
			<RecentNews/>
			
			<ConnectedSection/>
	  	</>
	);
  }
  