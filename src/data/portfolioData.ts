
/**
 * AKSHAY KUMAR — PORTFOLIO DATA
 *
 * Confirmed profile details:
 * LinkedIn headline: B.Tech CSE (AI & ML) Student
 * College: Delhi Technical Campus
 * Professional role: AI/ML Developer
 * Degree: B.Tech CSE (AI & ML)
 * Public email: akshaykkumar2006@gmail.com
 *
 * LinkedIn About section was not supplied.
 * The bio below is original portfolio copy.
 *
 * Do not add unverified employment history,
 * achievements, metrics, awards, or qualifications.
 */

export type PortfolioLink = {
    label: string;
    url: string;
    type:
    | "github"
    | "live"
    | "linkedin"
    | "instagram"
    | "email"
    | "external";
};

export type SkillGroup = {
    id: string;
    label: string;
    cardLabel: string;
    items: string[];
    cardItems: string[];
    note: string;
};

export type FocusDomain = {
    id: string;
    code: string;
    title: string;
    cardTag: string;
    description: string;
    connectedProjects: string[];
};

export type PortfolioCard = {
    id: string;
    index: string;
    label: string;
    category: string;
    title: string;
    subtitle: string;
    avatarUrl?: string;
    avatarAlt?: string;
    resumeUrl?: string;
    description: string;
    context: string;
    highlights: string[];
    technologies: string[];
    skillGroups?: SkillGroup[];
    focusDomains?: FocusDomain[];
    links: PortfolioLink[];
    featured: boolean;
};

export type PortfolioProfile = {
    name: string;
    username: string;
    location: string;
    headline: string;
    role: string;
    college: string;
    degree: string;
    email: string;
    tagline: string;
    bio: string;
    github: string;
    linkedin: string;
    instagram: string;
};

export const portfolioProfile: PortfolioProfile = {
    name: "Akshay Kumar",
    username: "justakshaay",
    location: "Delhi, India",

    headline: "B.Tech CSE (AI & ML) Student",
    role: "AI/ML Developer",
    college: "Delhi Technical Campus",
    degree: "B.Tech CSE (AI & ML)",

    email: "akshaykkumar2006@gmail.com",

    tagline: "LEARNING. BUILDING. EXPLORING.",

    bio:
        "I'm Akshay Kumar, an AI/ML Developer and B.Tech CSE " +
        "(AI & ML) student at Delhi Technical Campus. I enjoy " +
        "exploring technology, solving problems, and turning " +
        "ideas into practical software projects. My work spans " +
        "Python, C++, web development, and intelligent systems. " +
        "I'm particularly interested in artificial intelligence, " +
        "machine learning, and building technology that solves " +
        "real-world problems.",

    github: "https://github.com/justakshaay",

    linkedin:
        "https://www.linkedin.com/in/akshay-kumar-2472b6381/",

    instagram:
        "https://www.instagram.com/justakshaay",
};

export const portfolioCards: PortfolioCard[] = [
    {
        id: "about",
        index: "01",
        label: "ABOUT ME",
        category: "PROFILE",

        title: "Akshay Kumar",

        subtitle: "AI/ML Developer. Student. Builder.",

        avatarUrl: "/akshay-portrait.jpg.png",
        avatarAlt: "Akshay Kumar",
        resumeUrl: "/resume.pdf",

        description:
            "I'm Akshay Kumar, an AI/ML Developer pursuing " +
            "B.Tech in Computer Science and Engineering " +
            "(Artificial Intelligence & Machine Learning) at " +
            "Delhi Technical Campus.",

        context:
            "I enjoy learning by building. My projects explore " +
            "software development, intelligent systems, algorithms, " +
            "and practical applications of technology.",

        highlights: [
            "AI/ML Developer",
            "B.Tech CSE (AI & ML) Student",
            "Delhi Technical Campus",
            "Based in Delhi, India",
            "Interested in AI, machine learning, and software development",
            "Learning through practical project development",
        ],

        technologies: [
            "Python",
            "C++",
            "TypeScript",
            "React",
            "Git",
            "GitHub",
        ],

        links: [
            {
                label: "GITHUB PROFILE",
                url: "https://github.com/justakshaay",
                type: "github",
            },
            {
                label: "LINKEDIN PROFILE",
                url: "https://www.linkedin.com/in/akshay-kumar-2472b6381/",
                type: "linkedin",
            },
            {
                label: "EMAIL ME",
                url: "akshaykkumar2006@gmail.com",
                type: "email",
            },
        ],

        featured: false,
    },

    {
        id: "skills",
        index: "02",
        label: "SKILLS",
        category: "TECH STACK",

        title: "SKILLS",

        subtitle: "Core languages, AI/ML concepts, UI, and tooling.",

        description:
            "Technical stack drawn from my B.Tech CSE (AI & ML) " +
            "coursework and software projects spanning NAVIS, " +
            "PassForge, and TubeVault.",

        context:
            "Focused on combining Python and C++ foundations with " +
            "modern TypeScript/React interfaces, backend APIs, and " +
            "applied intelligent systems.",

        skillGroups: [
            {
                id: "ai-ml",
                label: "AI & ML",
                cardLabel: "AI & ML",
                items: [
                    "Python",
                    "Extended Kalman Filter",
                    "A* Path Planning",
                ],
                cardItems: ["Python", "EKF Fusion", "A* Planning"],
                note:
                    "Sensor fusion, obstacle-aware path planning, and " +
                    "intelligent systems built for GPS-denied navigation in NAVIS.",
            },
            {
                id: "languages",
                label: "LANGUAGES",
                cardLabel: "LANGUAGES",
                items: [
                    "Python",
                    "C++",
                    "TypeScript",
                    "JavaScript",
                ],
                cardItems: ["Python", "C++", "TypeScript"],
                note:
                    "Used across algorithm design, CLI security checks in " +
                    "PassForge, FastAPI/Flask backends, and typed web UIs.",
            },
            {
                id: "web-ui",
                label: "WEB & UI",
                cardLabel: "WEB & UI",
                items: [
                    "React",
                    "Three.js",
                    "React Three Fiber",
                    "HTML5",
                    "CSS3",
                    "Tailwind CSS",
                    "Vite",
                ],
                cardItems: ["React", "Three.js", "Tailwind CSS"],
                note:
                    "Interactive 3D terrain and 2D tactical visualization in " +
                    "NAVIS, plus starter web templates in TubeVault.",
            },
            {
                id: "tools-systems",
                label: "TOOLS & SYSTEMS",
                cardLabel: "TOOLS",
                items: [
                    "FastAPI",
                    "Flask",
                    "WebSockets",
                    "Uvicorn",
                    "yt-dlp",
                    "Git",
                    "GitHub",
                ],
                cardItems: ["FastAPI", "Flask", "Git / GitHub"],
                note:
                    "Real-time WebSocket telemetry, local Flask services, " +
                    "and version-controlled project workflows.",
            },
        ],

        highlights: [
            "AI & ML — sensor fusion and path planning in Python",
            "Languages — Python, C++, TypeScript, and JavaScript",
            "Web & UI — React, Three.js, Vite, HTML5, CSS3, Tailwind CSS",
            "Tools & Systems — FastAPI, Flask, WebSockets, Git, GitHub",
        ],

        technologies: [
            "Python",
            "C++",
            "TypeScript",
            "JavaScript",
            "React",
            "Three.js",
            "FastAPI",
            "Flask",
            "WebSockets",
            "Tailwind CSS",
            "Vite",
            "Git",
            "GitHub",
        ],

        links: [
            {
                label: "GITHUB PROFILE",
                url: "https://github.com/justakshaay",
                type: "github",
            },
        ],

        featured: false,
    },

    {
        id: "focus",
        index: "03",
        label: "FOCUS",
        category: "DOMAINS",

        title: "FOCUS",

        subtitle: "Core engineering domains across AI/ML, security, and full-stack software.",

        description:
            "Areas of study and software development grounded in my " +
            "B.Tech CSE (AI & ML) curriculum and practical project builds.",

        context:
            "Each domain pairs theoretical computer science foundations " +
            "with focused project implementations across navigation simulation, " +
            "local utilities, and interactive web applications.",

        focusDomains: [
            {
                id: "applied-ai",
                code: "01 // Applied AI & Autonomous Logic",
                title: "Applied AI & Autonomous Logic",
                cardTag: "APPLIED AI & LOGIC",
                description:
                    "Adaptive machine learning systems, pathfinding/navigation models, " +
                    "and data-driven decision workflows.",
                connectedProjects: ["NAVIS"],
            },
            {
                id: "security-local",
                code: "02 // Security & Local-First Utilities",
                title: "Security & Local-First Utilities",
                cardTag: "LOCAL-FIRST TOOLS",
                description:
                    "Privacy-focused developer tools, deterministic password/cryptography " +
                    "workflows, and offline-capable desktop/web utilities.",
                connectedProjects: ["PassForge", "TubeVault"],
            },
            {
                id: "fullstack-systems",
                code: "03 // Full-Stack & Interactive Systems",
                title: "Full-Stack & Interactive Systems",
                cardTag: "FULL-STACK SYSTEMS",
                description:
                    "End-to-end Python and TypeScript/React architecture built with " +
                    "clean interfaces and reliable execution.",
                connectedProjects: ["NAVIS", "TubeVault"],
            },
        ],

        highlights: [
            "01 // Applied AI & Autonomous Logic",
            "02 // Security & Local-First Utilities",
            "03 // Full-Stack & Interactive Systems",
        ],

        technologies: [
            "Python",
            "C++",
            "TypeScript",
            "React",
            "FastAPI",
            "Flask",
            "Three.js",
        ],

        links: [
            {
                label: "GITHUB PROFILE",
                url: "https://github.com/justakshaay",
                type: "github",
            },
        ],

        featured: false,
    },

    {
        id: "navis",
        index: "04",
        label: "NAVIS",
        category: "AUTONOMOUS NAVIGATION",

        title: "NAVIS",

        subtitle:
            "Networked Adaptive Visual Intelligent Space Navigation.",

        description:
            "An autonomous planetary rover guidance, navigation, " +
            "and control simulation platform designed for GPS-denied " +
            "environments. NAVIS explores rover navigation, sensor " +
            "fusion, path planning, and coordinated satellite support.",

        context:
            "Planetary rovers cannot depend on conventional GPS. " +
            "NAVIS explores navigation and coordination approaches " +
            "for operating in environments where satellite positioning " +
            "is unavailable or intermittent.",

        highlights: [
            "Python/FastAPI simulation backend",
            "Extended Kalman Filter sensor fusion",
            "A* obstacle-aware path planning",
            "2D Martian tactical visualization",
            "Interactive Three.js 3D terrain",
            "Multi-agent rover coordination",
            "WebSocket-based real-time telemetry",
        ],

        technologies: [
            "Python",
            "FastAPI",
            "React",
            "TypeScript",
            "Vite",
            "Three.js",
            "React Three Fiber",
            "Tailwind CSS",
            "WebSockets",
            "Uvicorn",
        ],

        links: [
            {
                label: "LIVE DEMO",
                url:
                    "https://navis-networked-adaptive-visual-int.vercel.app/",
                type: "live",
            },
            {
                label: "GITHUB REPOSITORY",
                url:
                    "https://github.com/justakshaay/" +
                    "NAVIS-Networked-Adaptive-Visual-Intelligent-Space-Navigation-Sounds-like-a-real-aerospace-system",
                type: "github",
            },
        ],

        featured: true,
    },

    {
        id: "passforge",
        index: "05",
        label: "PASSFORGE",
        category: "PYTHON APPLICATION",

        title: "PassForge",

        subtitle: "Password strength checker.",

        description:
            "A Python-based password strength checker that evaluates " +
            "passwords using multiple security criteria and provides " +
            "actionable feedback to help users improve password quality.",

        context:
            "The application evaluates password length, character " +
            "diversity, uppercase and lowercase letters, digits, " +
            "special characters, and weak sequential or repeated patterns.",

        highlights: [
            "Password length validation",
            "Uppercase and lowercase detection",
            "Digit and special-character checks",
            "Repeated and sequential pattern detection",
            "Actionable password improvement feedback",
            "Hidden password input using getpass",
            "Command-line interface",
        ],

        technologies: [
            "Python",
            "string",
            "getpass",
        ],

        links: [
            {
                label: "GITHUB REPOSITORY",
                url: "https://github.com/justakshaay/PassForge",
                type: "github",
            },
        ],

        featured: true,
    },

    {
        id: "tubevault",
        index: "06",
        label: "TUBEVAULT",
        category: "LOCAL WEB APPLICATION",

        title: "TubeVault",

        subtitle: "Local video and audio downloader.",

        description:
            "A local personal web application for preparing authorized " +
            "YouTube video and audio downloads. The repository describes " +
            "its current implementation as a Flask starter application.",

        context:
            "The project establishes a local web application structure " +
            "with a dedicated downloads folder and a foundation for " +
            "authorized media-download functionality.",

        highlights: [
            "Local Flask application",
            "Starter web interface",
            "Dedicated downloads directory",
            "HTML template structure",
            "Static CSS and JavaScript assets",
            "yt-dlp installed for subsequent development stages",
        ],

        technologies: [
            "Python 3",
            "Flask",
            "HTML5",
            "CSS3",
            "JavaScript",
            "yt-dlp",
        ],

        links: [
            {
                label: "GITHUB REPOSITORY",
                url: "https://github.com/justakshaay/TubeVault",
                type: "github",
            },
        ],

        featured: true,
    },

    {
        id: "contact",
        index: "07",
        label: "CONTACT",
        category: "CONNECT",

        title: "Let's Connect.",

        subtitle: "Have an idea? Let's build something.",
        resumeUrl: "/resume.pdf",

        description:
            "Interested in technology, AI/ML, software development, " +
            "or collaborating on interesting projects? Reach out.",

        context:
            "Connect with me through my public profiles or send " +
            "me an email.",

        highlights: [
            "Available through public email",
            "GitHub — code and projects",
            "LinkedIn — professional profile",
            "Instagram — social profile",
        ],

        technologies: [],

        links: [
            {
                label: "SEND AN EMAIL",
                url: "akshaykkumar2006@gmail.com",
                type: "email",
            },
            {
                label: "GITHUB",
                url: "https://github.com/justakshaay",
                type: "github",
            },
            {
                label: "LINKEDIN",
                url: "https://www.linkedin.com/in/akshay-kumar-2472b6381/",
                type: "linkedin",
            },
            {
                label: "INSTAGRAM",
                url: "https://www.instagram.com/justakshaay",
                type: "instagram",
            },
        ],

        featured: false,
    },
];

export const featuredProjects = portfolioCards.filter(
    (card) => card.featured,
);

export const getPortfolioCard = (
    id: string,
): PortfolioCard | undefined => {
    return portfolioCards.find((card) => card.id === id);
};

export const getPortfolioCardByIndex = (
    index: number,
): PortfolioCard | undefined => {
    return portfolioCards[index];
};
