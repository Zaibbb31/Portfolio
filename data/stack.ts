export interface Wagon {
  code: string;
  category: string;
  items: string[];
}

export const STACK: Wagon[] = [
  {
    code: "BOXN-01",
    category: "AI & Generative Tools",
    items: ["ChatGPT", "Claude", "Google AI Studio", "Gemini", "Midjourney", "Nano Banana", "Cursor", "Antigravity"],
  },
  {
    code: "BCN-02",
    category: "UI/UX & Product Design",
    items: ["Figma", "Design Systems", "Auto Layout", "Variables & Tokens", "UX Research", "Wireframing", "Prototyping", "SaaS Dashboard Design"],
  },
  {
    code: "BRN-03",
    category: "Creative Frontend Development",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "shadcn/ui"],
  },
  {
    code: "BTPN-04",
    category: "Motion & Creative Development",
    items: ["GSAP", "Framer Motion", "Lenis", "ScrollTrigger", "Spline", "Three.js", "Lottie", "WebGL"],
  },
  {
    code: "BLC-05",
    category: "AI-Powered Workflow & Deployment",
    items: ["Vibe Coding", "Prompt Engineering", "AI-Assisted Development", "Git & GitHub", "Vercel", "API Integration", "Automation", "MCP"],
  },
];

export const GUARDS_VAN = "Design Systems & Engineering · Design Engineering · Product Strategy · UI/UX Design & Research";
