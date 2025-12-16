// lib/fontawesome.ts
import { config, library } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

// solid icons
import { faArrowRight, faArrowLeft, faChevronRight, faArrowTrendUp, faCode } from "@fortawesome/free-solid-svg-icons";

// brand icons
import {
    faFacebook,
    faTwitter,
    faInstagram,
    faLinkedin,
    faGithub,
    faYoutube
} from "@fortawesome/free-brands-svg-icons";

config.autoAddCss = false; // important for Next.js

library.add(
    faArrowRight,
    faArrowLeft,
    faChevronRight,
    faArrowTrendUp,
    faCode,
    faFacebook,
    faTwitter,
    faInstagram,
    faLinkedin,
    faGithub,
    faYoutube
);
