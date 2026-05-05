"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie
} from "recharts"

type Nivel = {
  nivel: string
  cantidad: number
}

type Depto = {
  departamento: string
  cantidad: number
}

type ApiResponse<T> = {
  data: T
}

type JubilacionResponse = {
  empleados_en_riesgo: number | string
}

type JubilacionPorcentajeResponse = {
  porcentaje_riesgo: number | string
}

type JubilacionRiesgoAltoResponse = {
  riesgo_alto: number | string
}

type JubilacionNivelItem = {
  nivel: string
  cantidad: number | string
}

type JubilacionDeptoItem = {
  departamento: string
  cantidad: number | string
}

export function JubilacionSection() {

  const [total, setTotal] = useState(0)
  const [porcentaje, setPorcentaje] = useState(0)
  const [riesgoAlto, setRiesgoAlto] = useState(0)

  const [dataNivel, setDataNivel] = useState<Nivel[]>([])
  const [dataDepto, setDataDepto] = useState<Depto[]>([])

  const colores = ["#22c55e", "#f59e0b", "#ef4444"]

  useEffect(() => {

    // 🔥 TOTAL
    fetch("/api/kpi/jubilacion")
      .then(res => res.json())
      .then((data: ApiResponse<JubilacionResponse>) => setTotal(Number(data.data.empleados_en_riesgo) || 0))

    // 🔥 PORCENTAJE
    fetch("/api/kpi/jubilacion-porcentaje")
      .then(res => res.json())
      .then((data: ApiResponse<JubilacionPorcentajeResponse>) => setPorcentaje(Number(data.data.porcentaje_riesgo) || 0))

    // 🔥 RIESGO ALTO
    fetch("/api/kpi/jubilacion-riesgo-alto")
      .then(res => res.json())
      .then((data: ApiResponse<JubilacionRiesgoAltoResponse>) => setRiesgoAlto(Number(data.data.riesgo_alto) || 0))

    // 🔥 NIVEL
    fetch("/api/kpi/jubilacion-nivel")
      .then(res => res.json())
      .then((data: ApiResponse<JubilacionNivelItem[]>) => {
        const limpio = data.data.map((item) => ({
          nivel: item.nivel,
          cantidad: Number(item.cantidad)
        }))
        setDataNivel(limpio)
      })

    // 🔥 DEPARTAMENTO
    fetch("/api/kpi/jubilacion-departamento")
      .then(res => res.json())
      .then((data: ApiResponse<JubilacionDeptoItem[]>) => {
        const limpio = data.data
          .map((item) => ({
            departamento: String(item.departamento),
            cantidad: Number(item.cantidad)
          }))
          .filter((item) => item.cantidad > 0)

        setDataDepto(limpio)
      })

  }, [])

  // 🔥 ORDENAR DEPARTAMENTOS
  const dataDeptoOrdenado = [...dataDepto].sort((a, b) => b.cantidad - a.cantidad)

  // 🔥 PEOR DEPARTAMENTO
  const peorDepto =
    dataDeptoOrdenado.length > 0
      ? dataDeptoOrdenado[0]
      : null


  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold text-center">
        Pronóstico de Jubilaciones (Riesgo)
      </h1>
      <p className="text-center text-gray-500 text-sm">
        Proyección de empleados en riesgo basada en brecha de habilidades y sucesión
      </p>
      {/* 🔥 KPIs SUPERIORES */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">Empleados en Riesgo</p>
            <h2 className={`
  text-5xl font-bold transition-all duration-500
  ${total > 100 ? "text-red-600" :
                total > 50 ? "text-yellow-500" :
                  "text-green-600"}
`}>
              {total}
            </h2>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">% Riesgo</p>
            <h2 className="text-3xl font-bold text-orange-500">
              {porcentaje.toFixed(2)}%
            </h2>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">Riesgo Alto</p>
            <h2 className="text-3xl font-bold text-red-700">
              {riesgoAlto}
            </h2>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">Depto crítico</p>
            <h2 className="text-lg font-bold text-red-600">
              {peorDepto?.departamento || "-"}
            </h2>
          </CardContent>
        </Card>

      </div>

      {/* 📊 DONUT */}
      <div className="bg-white p-4 rounded-xl shadow">

        <h2 className="text-center mb-4 font-semibold">
          Nivel de Riesgo
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 items-center">

          <div className="flex justify-center">
            <PieChart width={300} height={300}>
              <Pie
                data={dataNivel}
                dataKey="cantidad"
                nameKey="nivel"
                outerRadius={100}
                innerRadius={60}
                label={false} // 🔥 quitar saturación
              >
                {dataNivel.map((_, i) => (
                  <Cell key={i} fill={colores[i % colores.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </div>

          <div>
            {dataNivel.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: colores[i % colores.length] }}
                />
                <span>{item.nivel} ({item.cantidad})</span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* 📊 DEPARTAMENTO */}
      <div className="bg-white p-4 rounded-xl shadow">

        <h2 className="text-center mb-4 font-semibold">
          Riesgo por Departamento
        </h2>

        <div className="flex justify-center">
          <BarChart width={650} height={320} data={dataDeptoOrdenado}>
            <XAxis dataKey="departamento" />
            <YAxis />
            <Tooltip />

            <Bar dataKey="cantidad"
              animationDuration={800}
              animationEasing="ease-in-out">
              {dataDeptoOrdenado.map((item, i) => {
                let color = "#22c55e"

                if (item.cantidad > 120) color = "#ef4444"
                else if (item.cantidad > 80) color = "#f59e0b"

                return <Cell key={i} fill={color} />
              })}
            </Bar>

          </BarChart>
        </div>
      </div>

      {/* 🧠 INSIGHT */}
      <p className="text-center text-sm text-gray-600 max-w-xl mx-auto">
        {total > 100
          ? "Existe un alto riesgo de jubilaciones sin reemplazo planificado. Se recomienda activar planes de sucesión y transferencia de conocimiento."
          : total > 50
            ? "El riesgo es moderado. Se sugiere fortalecer la planificación de reemplazos en áreas críticas."
            : "El riesgo es bajo. La organización mantiene control sobre la transición de su fuerza laboral."}
      </p>

    </div>
  )
}