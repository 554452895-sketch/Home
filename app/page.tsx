"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { MainContent } from "@/components/dashboard/main-content"

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#0a0a0f]">
      <Sidebar />
      <MainContent />
    </div>
  )
}
