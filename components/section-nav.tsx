"use client"

import { useState, useEffect } from "react"
import { Home, Sparkles, Info, Briefcase, Phone } from "lucide-react"
import { cn } from "@/lib/utils"

const sections = [
  { id: "hero", label: "首页", icon: Home },
  { id: "features", label: "优势", icon: Sparkles },
  { id: "about", label: "关于", icon: Info },
  { id: "services", label: "服务", icon: Briefcase },
  { id: "contact", label: "联系", icon: Phone },
]

export function SectionNav() {
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id)
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id)
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 bg-foreground/95 backdrop-blur-md px-2 py-2 rounded-full shadow-lg border border-background/10">
        {sections.map((section) => {
          const Icon = section.icon
          const isActive = activeSection === section.id
          return (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                isActive
                  ? "bg-background text-foreground"
                  : "text-background/70 hover:text-background hover:bg-background/10"
              )}
            >
              <Icon className="h-4 w-4" />
              <span className={cn(
                "transition-all duration-300 overflow-hidden",
                isActive ? "max-w-20 opacity-100" : "max-w-0 opacity-0"
              )}>
                {section.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
