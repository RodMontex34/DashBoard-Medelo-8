"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/Sidebar"
import { DashboardSection } from "@/components/sections/DashboardSection"
import { RiesgoSection } from "@/components/sections/RiesgoSection"
import { BrechaSection } from "@/components/sections/BrechaSection"
import { CostosSection } from "@/components/sections/CostosSection"
import { JubilacionSection } from "@/components/sections/JubilacionSection"

export default function Home() {
  const [section, setSection] = useState("dashboard")

  return (
    <div className="flex h-screen bg-gray-100">

      <Sidebar section={section} setSection={setSection} />

      <div className="flex-1 p-8 overflow-auto">
        {section === "dashboard" && <DashboardSection />}
        {section === "riesgo" && <RiesgoSection />}
        {section === "brecha" && <BrechaSection />} {/* 🔥 aquí */}
        {section === "costos" && <CostosSection />}
        {section === "jubilacion" && <JubilacionSection />}
      </div>

    </div>
  )
}