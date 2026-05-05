"use client"

interface Props {
  section: string
  setSection: (value: string) => void
}

export function Sidebar({ section, setSection }: Props) {
  const menu = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "brecha", label: "Brecha", icon: "🧠" }, // 🔥 corregido
    { id: "riesgo", label: "Riesgo", icon: "⚠️" },
    { id: "jubilacion", label: "Jubilaciones", icon: "📅" },
    { id: "costos", label: "Costos", icon: "💰" },
  ]

  return (
    <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white p-5 shadow-2xl">

      <h2 className="text-2xl font-bold mb-8 tracking-wide">
        Dashboard RRHH
      </h2>

      <div className="space-y-2">
        {menu.map((item) => (
          <button
            key={item.id}
            onClick={() => setSection(item.id)}
            className={`
              w-full flex items-center gap-3 p-3 rounded-xl
              transition-all duration-300
              ${section === item.id
                ? "bg-blue-600 shadow-lg scale-105"
                : "hover:bg-gray-700 hover:scale-105"}
            `}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}