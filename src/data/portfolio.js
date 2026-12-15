export const portfolioData = {
  name: "Praise",
  title: "Frontend Developer & UI Designer",
  bio: "Passionate about building clean, high-performance web applications with smooth user experiences, modern aesthetics, and robust functionality.",
  email: "praiseiheanyichukwu@gmail.com",
  phone: "08068143652",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  
  skills: [
    { name: "React / Next.js", level: "Advanced", category: "Frontend" },
    { name: "Tailwind CSS", level: "Advanced", category: "Styling" },
    { name: "JavaScript (ES6+)", level: "Advanced", category: "Language" },
    { name: "UI/UX & Figma", level: "Intermediate", category: "Design" },
    { name: "Git & GitHub", level: "Intermediate", category: "Tools" },
    { name: "Responsive Design", level: "Expert", category: "Frontend" },
  ],

  projects: [
    {
      id: "lost-youth",
      title: "Lost Youth — Streetwear Lookbook",
      category: "Web App",
      shortDesc: "A minimalist, dark-themed e-commerce concept and digital lookbook for an urban streetwear brand.",
      fullDesc: "Designed as an immersive brand experience featuring compass-inspired iconography, product grid cards, interactive size selectors, a slide-out cart drawer, and a live drop countdown timer.",
      tags: ["Next.js", "Tailwind CSS", "Framer Motion", "State Management"],
      liveUrl: "/projects/lost-youth",
      githubUrl: "#",
      featured: true,
    },
    {
      
      id: "anime-tracker",
      title: "Anime Watchlist Tracker Hub",
      category: "Web App",
      shortDesc: "An interactive watchlist dashboard for tracking episodes, completion stats, and series ratings.",
      fullDesc: "Built with complex React state management and persistent localStorage syncing. Features instant search filtering, multi-category status tabs, automatic completion status transitions, and a modal for logging new series.",
      tags: ["Next.js", "Tailwind CSS", "Framer Motion", "localStorage"],
      liveUrl: "/projects/anime-tracker",
      githubUrl: "#",
      featured: true,
    },
    
    {
      id: "trello-clone",
      title: "Trello Light Clone",
      category: "Web App",
      shortDesc: "A task management app built with Next.js, Tailwind CSS, and localStorage.",
      fullDesc: "A feature-rich Kanban board application designed for productivity. Features draggable task cards, status columns, local state persistence, and a sleek dark-mode interface.",
      tags: ["Next.js", "Tailwind CSS", "React Hooks"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    }
  ]
};