"use client"

import { useState, useEffect, useCallback } from "react"
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Code,
  Smartphone,
  Brain,
  Rocket,
  Trophy,
  Users,
  Globe,
  Shield,
  Zap,
  BarChart3,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const slides = [
  {
    id: 1,
    title: "Transforming Ideas Into",
    highlight: "Digital Reality",
    subtitle: "We craft innovative solutions that drive business growth and digital excellence",
    cta: "Start Your Project",
    icon: Rocket,
    image: "/futuristic-digital-technology-abstract-dark-blue-c.jpg",
    gradient: "from-primary/30 via-transparent to-transparent",
  },
  {
    id: 2,
    title: "100+ Projects Delivered",
    highlight: "Worldwide",
    subtitle:
      "From startups to enterprises, we've helped businesses across 15+ countries achieve digital transformation",
    cta: "View Our Work",
    icon: Trophy,
    image: "/global-business-success-achievement-dark-tech-back.jpg",
    gradient: "from-accent/30 via-transparent to-transparent",
  },
  {
    id: 3,
    title: "Expert Web Development",
    highlight: "Solutions",
    subtitle:
      "Full-stack development with React, Next.js, Node.js and cutting-edge technologies for scalable applications",
    cta: "Explore Services",
    icon: Code,
    image: "/modern-web-development-code-screen-dark-background.jpg",
    gradient: "from-primary/30 via-transparent to-transparent",
  },
  {
    id: 4,
    title: "Mobile Apps That",
    highlight: "Captivate Users",
    subtitle: "Native iOS, Android and cross-platform mobile applications built for performance and user delight",
    cta: "See Mobile Work",
    icon: Smartphone,
    image: "/mobile-app-development-smartphones-dark-background.jpg",
    gradient: "from-accent/30 via-transparent to-transparent",
  },
  {
    id: 5,
    title: "AI-Powered",
    highlight: "Innovation",
    subtitle: "Leverage artificial intelligence, machine learning and automation to optimize your business processes",
    cta: "Explore AI Solutions",
    icon: Brain,
    image: "/artificial-intelligence-neural-network-dark-backgr.jpg",
    gradient: "from-primary/30 via-transparent to-transparent",
  },
  {
    id: 6,
    title: "50+ Happy Clients",
    highlight: "Trust Us",
    subtitle: "Building long-term partnerships with clients who trust us for their most critical digital initiatives",
    cta: "Read Testimonials",
    icon: Users,
    image: "/business-team-collaboration-success-dark-professio.jpg",
    gradient: "from-accent/30 via-transparent to-transparent",
  },
  {
    id: 7,
    title: "Global Reach",
    highlight: "Local Heart",
    subtitle: "Serving clients across USA, UK, UAE, Australia & India with 24/7 support and dedicated project managers",
    cta: "Contact Us",
    icon: Globe,
    image: "/global-network-connections-world-map-dark-tech-bac.jpg",
    gradient: "from-primary/30 via-transparent to-transparent",
  },
  {
    id: 8,
    title: "Enterprise-Grade",
    highlight: "Security",
    subtitle: "SOC2 compliant, GDPR ready solutions with end-to-end encryption and robust security protocols",
    cta: "Learn More",
    icon: Shield,
    image: "/cyber-security-shield-protection-dark-tech-backgro.jpg",
    gradient: "from-accent/30 via-transparent to-transparent",
  },
  {
    id: 9,
    title: "Lightning Fast",
    highlight: "Delivery",
    subtitle: "Agile methodology with 2-week sprints, transparent communication and on-time project delivery",
    cta: "Get Started",
    icon: Zap,
    image: "/speed-performance-fast-technology-dark-abstract-ba.jpg",
    gradient: "from-primary/30 via-transparent to-transparent",
  },
  {
    id: 10,
    title: "Data-Driven",
    highlight: "Results",
    subtitle: "Analytics-first approach ensuring measurable ROI, performance tracking and continuous optimization",
    cta: "See Case Studies",
    icon: BarChart3,
    image: "/data-analytics-dashboard-charts-dark-tech-backgrou.jpg",
    gradient: "from-accent/30 via-transparent to-transparent",
  },
]

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const nextSlide = useCallback(() => {
    if (!isAnimating) {
      setIsAnimating(true)
      setCurrentSlide((prev) => (prev + 1) % slides.length)
      setTimeout(() => setIsAnimating(false), 700)
    }
  }, [isAnimating])

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true)
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
      setTimeout(() => setIsAnimating(false), 700)
    }
  }

  const goToSlide = (index: number) => {
    if (!isAnimating && index !== currentSlide) {
      setIsAnimating(true)
      setCurrentSlide(index)
      setTimeout(() => setIsAnimating(false), 700)
    }
  }

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [nextSlide])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-all duration-700",
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105",
          )}
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.image})` }} />
          <div className={cn("absolute inset-0 bg-gradient-to-r", slide.gradient)} />
          <div className="absolute inset-0 bg-background/70" />
        </div>
      ))}

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-4 lg:px-8 flex items-center">
        <div className="max-w-4xl">
          {slides.map((slide, index) => {
            const Icon = slide.icon
            return (
              <div
                key={slide.id}
                className={cn(
                  "transition-all duration-700",
                  index === currentSlide
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8 absolute pointer-events-none",
                )}
              >
                {/* Icon Badge */}
                <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Villagers Tech</span>
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                  <span className="text-foreground">{slide.title}</span>
                  <br />
                  <span className="text-primary">{slide.highlight}</span>
                </h1>

                {/* Subtitle */}
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">{slide.subtitle}</p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button
                    onClick={() => scrollToSection("#contact")}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-full text-lg font-medium transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 group"
                  >
                    {slide.cta}
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => scrollToSection("#portfolio")}
                    className="border-border hover:bg-secondary px-8 py-6 rounded-full text-lg font-medium"
                  >
                    View Our Work
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Slide Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        <span className="text-xs text-muted-foreground mr-2">
          {String(currentSlide + 1).padStart(2, "0")}/{String(slides.length).padStart(2, "0")}
        </span>
        <div className="flex gap-1.5">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "transition-all duration-300 rounded-full",
                index === currentSlide
                  ? "w-8 h-2 bg-primary"
                  : "w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50",
              )}
            />
          ))}
        </div>
      </div>

      {/* Arrow Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 glass-card rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors group"
      >
        <ChevronLeft className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 glass-card rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors group"
      >
        <ChevronRight className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
      </button>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 hidden lg:flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground tracking-widest uppercase rotate-90 origin-center translate-y-8">
          Scroll
        </span>
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
