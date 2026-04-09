"use client"

import { useState } from "react"
import { 
  Plus, 
  Sparkles, 
  Lightbulb, 
  Settings, 
  HelpCircle,
  ChevronDown,
  Zap,
  Video,
  Home,
  Folder
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const menuItems = [
  { icon: Home, label: "首页", active: true },
  { icon: Video, label: "我的视频", badge: null },
  { icon: Folder, label: "项目", badge: null },
]

const moreItems = [
  { icon: Settings, label: "设置" },
  { icon: HelpCircle, label: "帮助中心" },
]

export function Sidebar() {
  const [credits] = useState(100)

  return (
    <aside className="w-64 bg-[#0f0f15] border-r border-white/5 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-semibold text-white">VideoAI</span>
        </div>
      </div>

      {/* Create Button */}
      <div className="p-4">
        <Button className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium gap-2">
          <Plus className="w-4 h-4" />
          创建新视频
        </Button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-2">
        <div className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                item.active 
                  ? "bg-white/10 text-white" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto text-xs bg-violet-500/20 text-violet-400 px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Creation Section */}
        <div className="mt-6">
          <div className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
            创作工具
          </div>
          <div className="space-y-1 mt-1">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
              <Sparkles className="w-5 h-5" />
              <span>AI 生成</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
              <Lightbulb className="w-5 h-5" />
              <span>灵感库</span>
            </button>
          </div>
        </div>

        {/* More Section */}
        <div className="mt-6">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-400 transition-colors">
            <span>更多</span>
            <ChevronDown className="w-3 h-3 ml-auto" />
          </button>
          <div className="space-y-1 mt-1">
            {moreItems.map((item) => (
              <button
                key={item.label}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Credits & Upgrade */}
      <div className="p-4 border-t border-white/5">
        <div className="bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 rounded-lg p-3 mb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400">剩余积分</span>
            <span className="text-sm font-semibold text-white flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-yellow-400" />
              {credits}
            </span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-1.5">
            <div 
              className="bg-gradient-to-r from-violet-500 to-fuchsia-500 h-1.5 rounded-full" 
              style={{ width: `${Math.min(credits, 100)}%` }}
            />
          </div>
        </div>
        <Button 
          variant="outline" 
          className="w-full border-violet-500/50 text-violet-400 hover:bg-violet-500/10 hover:text-violet-300"
        >
          升级会员
        </Button>
      </div>
    </aside>
  )
}
