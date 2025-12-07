"use client"

import { useEffect, useRef, useState } from "react"
import { Code, Smartphone, Brain, Cloud, Shield, Palette, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "Full-stack web applications built with modern frameworks and best practices for scalable, high-performance solutions.",
    features: ["React & Next.js", "Node.js & Python", "Database Design", "API Development"],
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile apps that deliver exceptional user experiences on iOS and Android.",
    features: ["React Native", "Flutter", "iOS & Android", "App Store Optimization"],
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions powered by cutting-edge AI and ML technologies to automate and optimize your business.",
    features: ["Predictive Analytics", "NLP Solutions", "Computer Vision", "Custom AI Models"],
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and DevOps practices for reliable, secure, and efficient operations.",
    features: ["AWS & Azure", "CI/CD Pipelines", "Microservices", "Container Orchestration"],
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.",
    features: ["Security Audits", "Penetration Testing", "Compliance", "Data Protection"],
    color: "from-red-500/20 to-rose-500/20",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Human-centered design solutions that create intuitive, engaging, and accessible digital experiences.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    color: "from-cyan-500/20 to-teal-500/20",
  },
]

export default function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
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

  const scrollToContact = () => {
    const element = document.querySelector("#contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section ref={sectionRef} id="services" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-transparent to-secondary/20" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div
          className={cn(
            "text-center max-w-3xl mx-auto mb-16 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <span className="inline-block text-primary text-sm font-medium tracking-widest uppercase mb-4">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Our Services Span Every Stage of <span className="text-primary">Transformation</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Explore how we help businesses transform with our comprehensive suite of technology services.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className={cn(
                  "relative group transition-all duration-700",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="h-full glass-card rounded-3xl p-8 hover:border-primary/30 transition-all duration-500 overflow-hidden">
                  {/* Gradient Background on Hover */}
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 rounded-3xl",
                      service.color,
                      hoveredIndex === index && "opacity-100",
                    )}
                  />

                  <div className="relative">
                    {/* Icon */}
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-foreground mb-4">{service.title}</h3>

                    {/* Description */}
                    <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Learn More */}
                    <button className="inline-flex items-center gap-2 text-primary font-medium group/btn">
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div
          className={cn(
            "text-center mt-16 transition-all duration-700 delay-500",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <p className="text-muted-foreground mb-6">Need a custom solution? Let's discuss your project requirements.</p>
          <Button
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-full text-lg font-medium transition-all duration-300 hover:shadow-xl hover:shadow-primary/25"
          >
            Get a Free Consultation
          </Button>
        </div>
      </div>
    </section>
  )
}
