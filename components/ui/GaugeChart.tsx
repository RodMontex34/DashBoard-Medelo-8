import { PieChart, Pie, Cell } from "recharts"

export function GaugeChart({ value = 0 }: { value: number }) {

  const getColor = () => {
    if (value >= 50) return "#ef4444" // rojo
    if (value >= 20) return "#f59e0b" // amarillo
    return "#22c55e" // verde
  }

  const getLabel = () => {
    if (value >= 50) return "Alto"
    if (value >= 20) return "Moderado"
    return "Bajo"
  }

  const data = [
    { name: "valor", value: value },
    { name: "resto", value: 100 - value }
  ]

  return (
    <div className="flex flex-col items-center justify-center relative">

      {/* 🔥 GAUGE */}
      <PieChart width={260} height={160}>
        <Pie
          data={data}
          startAngle={180}
          endAngle={0}
          innerRadius={70}
          outerRadius={95}
          dataKey="value"
          stroke="none"
        >
          {/* COLOR DINÁMICO */}
          <Cell fill={getColor()} />
          <Cell fill="#e5e7eb" />
        </Pie>
      </PieChart>

      {/* 🔥 VALOR CENTRADO */}
      <div className="absolute top-[55%] text-center">

        <h2 className="text-3xl font-bold">
          {value.toFixed(1)}%
        </h2>

        <p className={`
          text-sm font-semibold mt-1
          ${value >= 50 ? "text-red-600" :
            value >= 20 ? "text-yellow-600" :
              "text-green-600"}
        `}>
          Riesgo {getLabel()}
        </p>

      </div>

    </div>
  )
}