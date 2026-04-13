"use client"

import { useRef } from "react"
import { useInView } from "framer-motion"
import ProjectCard from "@/components/project-card"
import ScrollReveal from "@/components/scroll-reveal"

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const projects = [
    {
      id: 1,
      title: "Invoice-Gen Project",
      description:
        "A modern, full-stack invoice generator web app designed for speed and simplicity. Users can create, customize, and download professional invoices in real-time with a clean and responsive UI. Built using React for the frontend and optimized for seamless performance, with dynamic data handling and smooth user experience.",
      image: "/projects/invoice.png",
      isGif: true,
      liveUrl: "https://invoice-gen-new-oowl.vercel.app/",
      githubUrl: "https://github.com/AnasDev017/INVOICE_GEN_NEW",
      tags: ["React", "NodeJs", "MongoDB", "ExpressJs"],
    },
    {
      id: 2,
      title: "Client Project",
      description:
        "A modern and visually engaging digital studio website focused on delivering high-quality UI/UX and  full-stack development solutions. Designed with smooth animations, responsive layouts, and a premium user experience, the platform showcases creative web projects, services, and workflows. Built with modern web technologies and optimized for performance, scalability, and seamless interaction across all devices. Perfectly crafted to reflect a professional digital agency presence..",
      image: "/projects/numberWeb.png",
      isGif: false,
      liveUrl: "https://tofi-studio-official.vercel.app/",
      githubUrl: "https://github.com/AnasDev017/Finalized-Tofi-Project",
      tags: ["React", "NodeJs", "MongoDB", "AI"],
    },
    {
      id: 3,
      title: "Pitch Craft",
      description:
        "An AI-powered pitch generator that turns ideas into investor-ready content using Google Gemini AI. Built with a clean, responsive UI and helped me learn real-world AI integration in web apps.",
      image: "/projects/pitchCraft.png",
      isGif: false,
      liveUrl: "https://ideafy-v1.netlify.app/",
      githubUrl: "https://github.com/AnasDev017?tab=repositories",
      tags: ["Gemini AI", "FireBase", "JavaScript","API"],
    },
    {
      id: 4,
      title: "Quiz-App",
      description:
        "A responsive quiz web application with real-time answer validation, score tracking, and interactive UI. Built using HTML, CSS, and JavaScript, offering a smooth and engaging user experience with instant feedback and replay functionality..",
      image: "/projects/Quiz-App.png",
      isGif: false,
      liveUrl: "https://anas-x-quiz-app.netlify.app",
      githubUrl: "https://github.com/AnasDev017?tab=repositories",
      tags: ["JavaScript", "HTML", "CSS"],
    },
    {
      id: 5,
      title: "Air-For-Share (CLONE)",
      description:
        "A real-time file sharing web app inspired by AirDrop, allowing users to instantly send and receive files with a simple and fast interface. Focused on smooth user experience and quick device-to-device sharing",
      image: "/projects/airforshare.png",
      isGif: false,
      liveUrl: "https://instant-sharing.netlify.app",
      githubUrl: "https://github.com/AnasDev017/Air_For_Share--Clone",
      tags: ["JavaScript", "Firebase", "React"],
    },
    {
      id: 6,
      title: "Modren-Mart Web-App",
      description:
        "Modern Mart is a fully responsive e-commerce website built with a modern and clean UI/UX. It features product listings, category sections, and smooth navigation to ensure a seamless shopping experience. The project is deployed on Netlify with optimized performance and a professional layout.",
      image: "/projects/mordren-mart.png",
      isGif: false,
      liveUrl: "modren-mart-by-anasdev.netlify.app",
      githubUrl: "https://github.com/AnasDev17/Modren-Mart-E-Commerce-Web-With-Firebase-DataBase",
      tags: ["JavaScript", "HTML", "CSS","FireBase","TypeScript"],
    },
  ]

  return (
    <div className="container mx-auto px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Here are some of my recent projects. Each project represents a unique challenge and showcases different
              skills and technologies.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Add null check before mapping */}
          {projects && projects.length > 0 ? (
            projects.map((project, index) => (
              <ScrollReveal key={project.id} delay={index * 0.1}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No projects available at the moment.</p>
            </div>
          )}
        </div>

        <ScrollReveal delay={0.6}>
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-6">
              Want to see more of my work? Check out my GitHub profile for additional projects.
            </p>
            <a
              href="https://github.com/AnasDev17?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-card hover:bg-card/80 text-foreground px-6 py-3 rounded-full border transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              View GitHub Profile
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
