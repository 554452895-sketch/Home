"use client"

import { useState, useEffect } from "react"
import { 
  MessageSquare, 
  Youtube, 
  BookOpen, 
  Gamepad2, 
  ImageIcon, 
  Film,
  Megaphone,
  Newspaper,
  Play,
  ArrowRight,
  RefreshCw,
  X,
  Sparkles,
  Home,
  GraduationCap,
  Grid3X3,
  Video
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const sections = [
  { id: "header-section", label: "首页", icon: Home },
  { id: "features", label: "功能", icon: Grid3X3 },
  { id: "videos", label: "视频", icon: Video },
]

const tutorials = [
  { title: "如何创建动画电影", tag: "新工具", color: "violet" },
  { title: "使用教育预设", tag: "新功能", color: "emerald" },
  { title: "AI 配音教程", tag: null, color: "blue" },
  { title: "创建音乐视频", tag: "热门", color: "pink" },
]

const features = [
  {
    icon: MessageSquare,
    title: "评论配音",
    description: "为无声视频添加 AI 生成的配音和解说",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Youtube,
    title: "长视频转短视频",
    description: "将 Youtube 长视频转换为精彩短视频",
    gradient: "from-red-500 to-orange-500",
  },
  {
    icon: BookOpen,
    title: "故事可视化",
    description: "将热门帖子故事转化为精彩视频",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Gamepad2,
    title: "游戏视频制作",
    description: "用 AI 从文字提示创建游戏视频",
    gradient: "from-emerald-500 to-green-500",
  },
  {
    icon: ImageIcon,
    title: "截图转视频广告",
    description: "将产品截图变成专业广告视频",
    gradient: "from-amber-500 to-yellow-500",
  },
  {
    icon: Film,
    title: "媒体转故事",
    description: "从视频和图片创建引人入胜的故事",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Megaphone,
    title: "广告生成器",
    description: "快速制作季节性促销视频广告",
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    icon: Newspaper,
    title: "新闻视频生成",
    description: "用最新信息和 AI 配音生成专业新闻视频",
    gradient: "from-slate-500 to-gray-500",
  },
]

export function MainContent() {
  const [showTutorials, setShowTutorials] = useState(true)
  const [activeSection, setActiveSection] = useState("header-section")

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 300

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        const element = document.getElementById(section.id)
        if (element) {
          const rect = element.getBoundingClientRect()
          const offsetTop = rect.top + window.scrollY
          if (scrollY >= offsetTop) {
            setActiveSection(section.id)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // 初始化
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <main className="flex-1 overflow-auto relative">
      {/* Header */}
      <header id="header-section" className="sticky top-0 z-10 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5 scroll-mt-0">
        <div className="flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold text-white">开始创作</h1>
            <p className="text-sm text-gray-400 mt-0.5">选择你想要的创作方式</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <RefreshCw className="w-4 h-4 mr-2" />
              刷新推荐
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Tutorials Section */}
        {showTutorials && (
          <section id="tutorials" className="mb-8 scroll-mt-20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-medium text-gray-400">学习如何使用</h2>
              <button 
                onClick={() => setShowTutorials(false)}
                className="text-gray-500 hover:text-gray-300 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {tutorials.map((tutorial, index) => (
                <button
                  key={index}
                  className="group relative bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-xl p-4 text-left transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {tutorial.tag && (
                        <span className={cn(
                          "inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-2",
                          tutorial.color === "violet" && "bg-violet-500/20 text-violet-400",
                          tutorial.color === "emerald" && "bg-emerald-500/20 text-emerald-400",
                          tutorial.color === "pink" && "bg-pink-500/20 text-pink-400",
                        )}>
                          {tutorial.tag}
                        </span>
                      )}
                      <h3 className="text-sm font-medium text-white group-hover:text-violet-300 transition-colors">
                        {tutorial.title}
                      </h3>
                    </div>
                    <Play className="w-4 h-4 text-gray-500 group-hover:text-violet-400 transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Main Title */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            今天想创作什么?
          </h2>
          <p className="text-sm text-gray-400">每日更新推荐</p>
        </div>

        {/* Features Grid */}
        <section id="features" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 scroll-mt-20">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </section>

        {/* My Videos Section */}
        <section id="videos" className="mt-12 scroll-mt-20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">我的视频</h2>
            <Button variant="ghost" size="sm" className="text-violet-400 hover:text-violet-300">
              查看全部
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          {/* Empty State */}
          <div className="bg-white/5 border border-white/5 rounded-2xl p-12 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-violet-400" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">开始你的第一个创作</h3>
            <p className="text-sm text-gray-400 mb-6 max-w-md mx-auto">
              选择上方的任意功能，用 AI 快速生成专业品质的视频内容
            </p>
            <Button className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white">
              创建新视频
            </Button>
          </div>
        </section>

        {/* Spacer for bottom nav */}
        <div className="h-24" />
      </div>

      {/* Bottom Section Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:left-[calc(50%+120px)]">
        <nav className="flex items-center gap-1 bg-[#1a1a24]/90 backdrop-blur-xl border border-white/10 rounded-full px-2 py-2 shadow-2xl shadow-black/50">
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
                    ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25"
                    : "text-gray-400 hover:text-white hover:bg-white/10"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className={cn(
                  "transition-all duration-300",
                  isActive ? "opacity-100 max-w-20" : "opacity-0 max-w-0 overflow-hidden"
                )}>
                  {section.label}
                </span>
              </button>
            )
          })}
        </nav>
      </div>
    </main>
  )
}

function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  gradient 
}: { 
  icon: React.ElementType
  title: string
  description: string
  gradient: string
}) {
  return (
    <button className="group relative bg-white/5 hover:bg-white/[0.08] border border-white/5 hover:border-white/10 rounded-2xl p-5 text-left transition-all duration-300 overflow-hidden">
      {/* Gradient Glow */}
      <div className={cn(
        "absolute -top-12 -right-12 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500",
        `bg-gradient-to-br ${gradient}`
      )} />
      
      <div className="relative">
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110",
          `bg-gradient-to-br ${gradient}`
        )}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        
        <h3 className="text-base font-semibold text-white mb-1.5 group-hover:text-violet-300 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-400 leading-relaxed">
          {description}
        </p>
        
        <div className="mt-4 flex items-center text-sm font-medium text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity">
          立即体验
          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </button>
  )
}
