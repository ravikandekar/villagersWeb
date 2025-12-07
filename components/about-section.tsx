"use client"

import { useEffect, useRef, useState } from "react"
import { Linkedin, Twitter, Mail, Award, Users, Target, Lightbulb, Heart, Sprout, Mountain } from "lucide-react"
import { cn } from "@/lib/utils"

const founders = [
  {
    name: "Ravii Kandekar",
    role: "CEO & Co-Founder",
    bio: "Visionary tech leader with 10+ years of experience in software development and digital transformation. Passionate about building innovative solutions that solve real-world problems.",
    image: "/images/ravi.jpeg",
    linkedin: "#",
    twitter: "#",
    email: "ravii@villagerstech.com",
    expertise: ["Strategic Leadership", "Product Vision", "Tech Innovation"],
  },
  {
    name: "Daya Walve",
    role: "CTO & Co-Founder",
    bio: "Technical architect and innovation enthusiast with expertise in AI, cloud computing, and scalable systems. Dedicated to delivering cutting-edge technology solutions.",
    image: "/professional-indian-male-cto-portrait-dark-suit-te.jpg",
    linkedin: "#",
    twitter: "#",
    email: "daya@villagerstech.com",
    expertise: ["System Architecture", "AI & ML", "Cloud Solutions"],
  },
]

const values = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "We constantly push boundaries to deliver cutting-edge solutions",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description: "Your success is our success - we prioritize your goals",
  },
  {
    icon: Target,
    title: "Results Driven",
    description: "We focus on delivering measurable outcomes and ROI",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Quality is non-negotiable in everything we create",
  },
]

const storyHighlights = [
  {
    icon: Sprout,
    title: "Rooted in Values",
    description: "Growing up in villages taught us the value of hard work, honesty, and community",
  },
  {
    icon: Mountain,
    title: "Overcoming Odds",
    description: "From fields to code - a journey of determination and endless learning",
  },
  {
    icon: Heart,
    title: "Giving Back",
    description: "Committed to empowering rural youth through technology education",
  },
]

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section ref={sectionRef} id="about" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute -left-40 top-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -right-40 bottom-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div
          className={cn(
            "text-center max-w-3xl mx-auto mb-20 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <span className="inline-block text-primary text-sm font-medium tracking-widest uppercase mb-4">About Us</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Where Deep Tech Meets <span className="text-primary">Human Vision</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            At Villagers Tech, we are a collective of passionate technologists bound together by our deep tech
            knowledge, human-centric mindset, and a passion for using technology to drive business transformation.
          </p>
        </div>

    <div
  className={cn(
    "mb-20 transition-all duration-700",
    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
  )}
>
  <div className="relative overflow-hidden rounded-3xl bg-card shadow-lg">
    <div className="grid lg:grid-cols-2 gap-0">
      
      {/* Founder Image */}
      <div className="relative h-[400px] lg:h-[800px] overflow-hidden">

        {/* Image — No Left Shadow */}
        <img
          src="/images/img-0772.jpeg"
          alt="Ravii Kandekar and Daya Walve - Co-Founders of Villagers Tech"
          className="w-full h-full object-cover object-top"
        />

        {/* ONLY bottom gradient for mobile */}
        <div className="absolute inset-0 bg-gradient-to-t from-card/70 via-transparent to-transparent lg:hidden" />
        
        {/* ONLY right gradient for large screens */}
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-transparent via-transparent to-card/60" />

        {/* Floating Tag */}
        <div className="absolute top-6 left-6 glass px-4 py-2 rounded-full flex items-center gap-2 shadow-md">
          <Heart className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">From Villages to Vision</span>
        </div>
      </div>

      {/* Story Content */}
      <div className="p-8 lg:p-12 flex flex-col justify-center">
        <span className="inline-block text-primary text-sm font-medium tracking-widest uppercase mb-4">
          Our Story
        </span>

        <h3 className="text-3xl lg:text-4xl font-bold mb-6 text-balance">
          Two Village Boys, <span className="text-primary">One Big Dream</span>
        </h3>

        <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
          <p>
            <span className="text-foreground font-semibold">We are farmers' sons.</span> Born and raised in rural
            Maharashtra, we grew up watching our parents work tirelessly in the fields. Those early village mornings
            taught us something no university ever could —{" "}
            <span className="text-primary font-medium">hard work, perseverance, and staying grounded.</span>
          </p>

          <p>
            While many dreamed of the city, we dreamed of bringing its opportunities back to our roots. With only
            determination and a shared vision, <span className="font-semibold text-foreground">Ravii and Daya</span>{" "}
            started coding on borrowed laptops, learning through late nights and failures.
          </p>

          <p>
            Today, <span className="text-primary font-semibold">Villagers Tech</span> is proof that your background
            doesn't define your future — your <span className="font-semibold">dedication</span> does. Our name honors our
            roots, reminding us that{" "}
            <span className="text-primary font-medium">simplicity, authenticity, and hard work</span> guide everything we build.
          </p>
        </div>

        {/* Highlights */}
        <div className="grid sm:grid-cols-3 gap-4">
          {storyHighlights.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="text-center p-4 rounded-2xl bg-secondary/50 shadow-sm">
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-semibold text-sm text-foreground mb-1">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
            )
          })}
        </div>

        {/* Quote
        <div className="mt-8 p-6 rounded-2xl border border-primary/20 bg-primary/5 shadow-sm">
          <p className="text-lg italic text-foreground mb-3">
            "We may have started from villages, but our vision has no boundaries. Every line of code we write carries
            the spirit of our ancestors — resilient, purposeful, and built to last."
          </p>
          <p className="text-sm text-primary font-medium">— Ravii Kandekar & Daya Walve</p>
        </div> */}

      </div>
    </div>
  </div>
</div>


        {/* Individual Founders Cards */}
        <div
          className={cn(
            "text-center mb-12 transition-all duration-700 delay-100",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <h3 className="text-2xl lg:text-3xl font-bold">
            Meet Our <span className="text-primary">Leadership</span>
          </h3>
          <p className="text-muted-foreground mt-2">The visionaries driving Villagers Tech forward</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-24">
          {founders.map((founder, index) => (
            <div
              key={founder.name}
              className={cn(
                "group relative transition-all duration-700",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
              )}
              style={{ transitionDelay: `${(index + 2) * 150}ms` }}
            >
              <div className="relative overflow-hidden rounded-3xl glass-card">
                {/* Founder Image */}
                <div className="relative h-[500px] overflow-hidden">
                  <img
                    src={founder.image || "/placeholder.svg"}
                    alt={`${founder.name} - ${founder.role} at Villagers Tech`}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                  {/* Floating Badge */}
                  <div className="absolute top-6 right-6 glass px-4 py-2 rounded-full">
                    <span className="text-primary text-sm font-medium">{founder.role.split(" ")[0]}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">{founder.name}</h3>
                  <p className="text-primary font-medium mb-4">{founder.role}</p>
                  <p className="text-muted-foreground mb-6 line-clamp-3">{founder.bio}</p>

                  {/* Expertise Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {founder.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full border border-primary/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-3">
                    <a
                      href={founder.linkedin}
                      className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
                      aria-label={`${founder.name}'s LinkedIn`}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={founder.twitter}
                      className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
                      aria-label={`${founder.name}'s Twitter`}
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a
                      href={`mailto:${founder.email}`}
                      className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
                      aria-label={`Email ${founder.name}`}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Company Values */}
        <div
          className={cn(
            "transition-all duration-700 delay-300",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <h3 className="text-2xl font-bold text-center mb-12">Our Core Values</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={value.title}
                  className="glass-card p-6 rounded-2xl text-center group hover:border-primary/30 transition-all duration-300"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
