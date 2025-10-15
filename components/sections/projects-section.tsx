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
      title: "Quiz-App",
      description:
        "A fast, mobile-friendly quiz app  with support for multiple languages , instant answer validation , score tracking 🧠, and a “Try Again” reset . Built with clean HTML, CSS & JS. Simple UI, smooth UX, and deployed on Netlify . Test knowledge across languages!",
      image: "/projects/Quiz-App.png",
      isGif: true,
      liveUrl: "https://anas-x-quiz-app.netlify.app/",
      githubUrl: "https://github.com/AnasDev17/Quiz-App",
      tags: ["HTML", "CSS", "JavaScript", ],
    },
    {
      id: 2,
      title: "Weather-App",
      description:
        "Anas‑X Weather App  is a clean, fast, and responsive weather app built with React  and OpenWeatherMap API . Just type a city name and boom — you get real-time weather, temp, humidity, and icons that match the vibe . Deployed on Netlify , it's mobile‑friendly and super smooth on all devices . A solid showcase of UI skills + API integration .",
      image: "/projects/weatherApp.png",
      isGif: false,
      liveUrl: "https://anas-x-wheather-app.netlify.app",
      githubUrl: "https://github.com/AnasDev17/Weather-App",
      tags: ["HTML", "CSS", "JavaScript","API"],
    },
    {
      id: 3,
      title: "E-Commerce App API Base",
      description:
        "API-powered e-commerce site  using HTML, CSS & JS. Fetches real-time product data via REST API , supports add to cart , dynamic pricing, item removal, and total calc . Fully responsive , smooth UX, and deployed on Netlify . Clean and modern storefront.",
      image: "/projects/store.png",
      isGif: false,
      liveUrl: "https://anas-x-ecommerce-store.netlify.app",
      githubUrl: "https://github.com/AnasDev17/E-Commerce-Store-API-Base",
      tags: ["HTML", "CSS", "JavaScript","API"],
    },
    {
      id: 4,
      title: "Alram-App",
      description:
        "A simple, responsive alarm clock  built with HTML, CSS & vanilla JS. Lets users set alarms , shows live digital time , and triggers sound alerts at set times . Smooth UI, works on mobile , and deployed on Netlify . Pure frontend, no external APIs.",
      image:
        "/projects/alramApp.png",
      isGif: false,
      liveUrl: "https://anas-x-alram-clock.netlify.app",
      githubUrl: "https://github.com/AnasDev17/Alarm-App",
      tags: ["JavaScript", "HTML", "CSS"],
    },
    {
      id: 5,
      title: "Lucky 7 Game",
      description:
        "A fun, interactive Lucky‑7 game  built with HTML, CSS & vanilla JS. Pick numbers, hit “Play,” and see if you land lucky‑7 . Includes score tracking, instant win/lose feedback, and clear UI. Responsive mobile‑friendly layout and hosted on Netlify . Pure front‑end joy!",
      image: "/projects/lucky7.png",
      isGif: false,
      liveUrl: "https://anas-x-smit-lucky-7.netlify.app",
      githubUrl: "https://github.com/AnasDev17/Lucky-7-Game",
      tags: ["JavaScript", "HTML", "CSS"],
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
