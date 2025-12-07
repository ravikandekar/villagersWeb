"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    name: "Priya Sharma",
    role: "CEO, TechStart India",
    image: "/professional-indian-woman-portrait-business.jpg",
    content:
      "Villagers Tech transformed our entire digital infrastructure. Their team's expertise in AI and cloud solutions helped us scale 10x within a year. Exceptional work!",
    rating: 5,
  },
  {
    name: "Amit Patel",
    role: "Founder, HealthPlus",
    image: "/professional-indian-man-portrait-entrepreneur.jpg",
    content:
      "The mobile app they developed for us has received outstanding feedback from our users. Their attention to detail and user experience is unmatched.",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    role: "CTO, GlobalRetail",
    image: "/professional-woman-portrait-tech-executive.jpg",
    content:
      "Working with Ravii and Daya's team was a pleasure. They delivered our e-commerce platform ahead of schedule and it exceeded all expectations.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Director, EduLearn",
    image: "/professional-indian-man-portrait-director.jpg",
    content:
      "Their expertise in building our learning management system has revolutionized how we deliver education. Truly innovative solutions!",
    rating: 5,
  },
  {
    name: "Michelle Chen",
    role: "VP Engineering, FinServe",
    image: "/placeholder.svg?height=100&width=100",
    content:
      "The fintech dashboard they built handles millions of transactions seamlessly. Their technical capabilities are impressive.",
    rating: 5,
  },
]

export default function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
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

  const nextTestimonial = useCallback(() => {
    if (!isAnimating) {
      setIsAnimating(true)
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
      setTimeout(() => setIsAnimating(false), 500)
    }
  }, [isAnimating])

  const prevTestimonial = () => {
    if (!isAnimating) {
      setIsAnimating(true)
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
      setTimeout(() => setIsAnimating(false), 500)
    }
  }

  // Autoplay
  useEffect(() => {
    const timer = setInterval(nextTestimonial, 6000)
    return () => clearInterval(timer)
  }, [nextTestimonial])

  return (
    <section ref={sectionRef} id="testimonials" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/10 to-transparent" />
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
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div
          className={cn(
            "max-w-4xl mx-auto transition-all duration-700 delay-200",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <div className="relative">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Quote className="w-6 h-6 text-primary" />
              </div>
            </div>

            {/* Testimonial Card */}
            <div className="glass-card rounded-3xl p-8 lg:p-12 text-center">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.name}
                  className={cn(
                    "transition-all duration-500",
                    index === currentIndex
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none",
                  )}
                >
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-lg lg:text-xl text-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center justify-center gap-4">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={`${testimonial.name} testimonial`}
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary/30"
                    />
                    <div className="text-left">
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-primary/20 transition-colors group"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all duration-300",
                      index === currentIndex ? "w-8 bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/50",
                    )}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-primary/20 transition-colors group"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
