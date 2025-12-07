"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Github } from "lucide-react"
import { cn } from "@/lib/utils"

const projects = [
  {
    title: "FinTech Dashboard",
    category: "Web Application",
    description: "A comprehensive financial management dashboard with real-time analytics and AI-powered insights.",
    image: "/modern-fintech-dashboard-dark-theme-with-charts-an.jpg",
    tags: ["React", "Node.js", "PostgreSQL", "AI"],
    link: "#",
  },
  {
    title: "Healthcare App",
    category: "Mobile Application",
    description: "Patient management system with telemedicine features and appointment scheduling.",
    image: "/healthcare-mobile-app-interface-dark-theme-medical.jpg",
    tags: ["React Native", "Firebase", "HIPAA"],
    link: "#",
  },
  {
    title: "E-Commerce Platform",
    category: "Full Stack",
    description: "Scalable e-commerce solution with inventory management and payment processing.",
    image: "/modern-ecommerce-platform-dark-theme-shopping.jpg",
    tags: ["Next.js", "Stripe", "MongoDB"],
    link: "#",
  },
  {
    title: "AI Chatbot System",
    category: "AI Solution",
    description: "Intelligent customer service chatbot with natural language processing capabilities.",
    image: "/ai-chatbot-interface-dark-theme-conversational.jpg",
    tags: ["Python", "TensorFlow", "NLP"],
    link: "#",
  },
  {
    title: "Smart IoT Platform",
    category: "IoT Solution",
    description: "Industrial IoT platform for real-time monitoring and predictive maintenance.",
    image: "/iot-dashboard-smart-devices-dark-theme-industrial.jpg",
    tags: ["AWS IoT", "Node.js", "MQTT"],
    link: "#",
  },
  {
    title: "Learning Management",
    category: "EdTech",
    description: "Interactive learning platform with video courses, assessments, and progress tracking.",
    image: "/learning-management-system-education-platform-dark.jpg",
    tags: ["Vue.js", "Django", "PostgreSQL"],
    link: "#",
  },
]

const categories = [
  "All",
  "Web Application",
  "Mobile Application",
  "AI Solution",
  "Full Stack",
  "IoT Solution",
  "EdTech",
]

export default function PortfolioSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState("All")
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)

  return (
    <section ref={sectionRef} id="portfolio" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div
          className={cn(
            "text-center max-w-3xl mx-auto mb-12 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <span className="inline-block text-primary text-sm font-medium tracking-widest uppercase mb-4">Our Work</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Explore our portfolio of successful projects that showcase our expertise and commitment to excellence.
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={cn(
            "flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 delay-100",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.title}
              className={cn(
                "group relative transition-all duration-700",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
              )}
              style={{ transitionDelay: `${(index % 6) * 100}ms` }}
            >
              <div className="glass-card rounded-3xl overflow-hidden hover:border-primary/30 transition-all duration-500">
                {/* Project Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={`${project.title} - ${project.category} project by Villagers Tech`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Overlay Links */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <a
                      href={project.link}
                      className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center hover:bg-primary transition-colors"
                      aria-label={`View ${project.title} live`}
                    >
                      <ExternalLink className="w-5 h-5 text-primary-foreground" />
                    </a>
                    <a
                      href="#"
                      className="w-12 h-12 rounded-full bg-secondary/90 flex items-center justify-center hover:bg-secondary transition-colors"
                      aria-label={`View ${project.title} source code`}
                    >
                      <Github className="w-5 h-5 text-foreground" />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="text-xs text-primary font-medium uppercase tracking-wider">{project.category}</span>
                  <h3 className="text-xl font-bold text-foreground mt-2 mb-3">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 text-xs bg-secondary text-muted-foreground rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
