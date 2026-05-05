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

// 🔥 TIPOS
type Depto = {
  departamento: string
  tasa: number
}

type Detalle = {
  estado: string
  cantidad: number
}

type ApiResponse<T> = {
  data: T
}

type KpiResponse = {
  tasa_sucesion: number | string
}

type RiesgoDeptoItem = {
  departamento: string
  tasa: number | string
}

type RiesgoDetalleItem = {
  estado: string
  cantidad: number | string
}

type RiesgoCriticoResponse = {
  sin_sucesor: number | string
}

type RiesgoCriticoPuestoResponse = {
  criticos_sin_sucesor: number | string
}

export function RiesgoSection() {

  const [kpi, setKpi] = useState(0)
  const [dataDepto, setDataDepto] = useState<Depto[]>([])
  const [dataDetalle, setDataDetalle] = useState<Detalle[]>([])
  const [riesgoCritico, setRiesgoCritico] = useState(0)
  const [criticos, setCriticos] = useState(0)

  const colores = ["#22c55e", "#ef4444"]

  useEffect(() => {

    // KPI principal
    fetch("/api/kpi/riesgo")
      .then(res => res.json())
      .then((data: ApiResponse<KpiResponse>) => {
        const value = Number(data.data.tasa_sucesion)
        setKpi(isNaN(value) ? 0 : value)
      })

    // departamento
    fetch("/api/kpi/riesgo-departamento")
      .then(res => res.json())
      .then((data: ApiResponse<RiesgoDeptoItem[]>) => {
        const limpio: Depto[] = data.data.map((item) => ({
          departamento: item.departamento,
          tasa: Number(item.tasa)
        }))
        setDataDepto(limpio)
      })

    // detalle donut
    fetch("/api/kpi/riesgo-detalle")
      .then(res => res.json())
      .then((data: ApiResponse<RiesgoDetalleItem[]>) => {
        const limpio: Detalle[] = data.data
          .map((item) => ({
            estado: item.estado,
            cantidad: Number(item.cantidad)
          }))
          .filter((item) => item.cantidad > 0)

        setDataDetalle(limpio)
      })

    // 🔥 puestos en riesgo (sin sucesor)
    fetch("/api/kpi/riesgo-critico")
      .then(res => res.json())
      .then((data: ApiResponse<RiesgoCriticoResponse>) => {
        setRiesgoCritico(Number(data.data.sin_sucesor))
      })

    // 🔥 puestos críticos en riesgo
    fetch("/api/kpi/riesgo-critico-puesto")
      .then(res => res.json())
      .then((data: ApiResponse<RiesgoCriticoPuestoResponse>) => {
        setCriticos(Number(data.data.criticos_sin_sucesor))
      })

  }, [])

  // 🔥 SEMÁFORO
  const nivel =
    kpi >= 80 ? "Bajo riesgo" :
      kpi >= 50 ? "Riesgo medio" :
        "Alto riesgo"

  const color =
    kpi >= 80 ? "text-green-600" :
      kpi >= 50 ? "text-yellow-500" :
        "text-red-600"

  // 🔥 TOP DEPARTAMENTO EN RIESGO
  const peorDepto =
    dataDepto.length > 0
      ? [...dataDepto].sort((a, b) => a.tasa - b.tasa)[0]
      : null

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold text-center">
        Tasa de Sucesión (Riesgo)
      </h1>
      <p className="text-center text-gray-500 text-sm">
        Evaluación del riesgo organizacional basado en la cobertura de sucesión
      </p>

      {/* 🔥 KPIs SUPERIORES */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* KPI 1 */}
        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">Tasa de Sucesión</p>

            <h2 className={`
  text-5xl font-bold transition-all duration-500
  ${kpi >= 80 ? "text-green-600" :
                kpi >= 50 ? "text-yellow-500" :
                  "text-red-600"}
`}>
              {kpi.toFixed(2)}%
            </h2>

            <p className={`mt-2 font-semibold ${color}`}>
              {nivel}
            </p>

            {/* 🔥 % en riesgo */}
            <p className="text-xs text-gray-400 mt-1">
              {(100 - kpi).toFixed(2)}% en riesgo
            </p>
          </CardContent>
        </Card>

        {/* KPI 2 */}
        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">
              Puestos en riesgo
            </p>

            <h2 className="text-3xl font-bold text-red-600">
              {riesgoCritico}
            </h2>

            <p className="text-xs text-gray-400 mt-1">
              Sin sucesor identificado
            </p>
          </CardContent>
        </Card>

        {/* KPI 3 */}
        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">
              Departamento más crítico
            </p>

            <h2 className="text-lg font-bold text-red-600">
              {peorDepto?.departamento || "—"}
            </h2>

            <p className="text-xs text-gray-400 mt-1">
              menor tasa de sucesión
            </p>
          </CardContent>
        </Card>

        {/* KPI 4 */}
        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">
              Puestos críticos en riesgo
            </p>

            <h2 className="text-3xl font-bold text-red-700">
              {criticos}
            </h2>

            <p className="text-xs text-gray-400 mt-1">
              Alto impacto organizacional
            </p>
          </CardContent>
        </Card>

      </div>

      {/* 🚨 ALERTA */}
      {kpi < 50 && (
        <div className="bg-red-100 text-red-700 p-3 rounded-xl text-center border border-red-300" >
          ⚠️ Alto riesgo organizacional: falta de sucesores en puestos clave
        </div>
      )}

      {/* 📊 GRAFICO POR DEPARTAMENTO */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-center mb-4 font-semibold">
          Tasa por Departamento
        </h2>

        <div className="flex justify-center">
          <BarChart width={500} height={300} data={dataDepto}>
            <XAxis dataKey="departamento" />
            <YAxis />
            <Tooltip />

            <Bar dataKey="tasa"
              animationDuration={800}
              animationEasing="ease-in-out">
              {dataDepto.map((item, i) => {
                let color = "#22c55e"

                if (item.tasa < 50) color = "#ef4444"
                else if (item.tasa < 80) color = "#f59e0b"

                return <Cell key={i} fill={color} />
              })}
            </Bar>

          </BarChart>
        </div>
      </div>

      {/* 🍩 DONUT */}
      <div className="bg-white p-4 rounded-xl shadow">

        <h2 className="text-center mb-4 font-semibold">
          Distribución de Sucesión
        </h2>

        {dataDetalle.length === 0 ? (
          <p className="text-center text-gray-500">
            No hay datos disponibles
          </p>
        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 items-center">

            {/* DONUT */}
            <div className="flex justify-center">
              <PieChart width={300} height={300}>
                <Pie
                  data={dataDetalle}
                  dataKey="cantidad"
                  nameKey="estado"
                  outerRadius={100}
                  innerRadius={60}
                  label={false} // 🔥 quitar saturación
                >
                  {dataDetalle.map((_, i) => (
                    <Cell key={i} fill={colores[i % colores.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </div>

            {/* LEYENDA */}
            <div className="space-y-2">
              {dataDetalle.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: colores[i % colores.length] }}
                  />
                  <span>
                    {item.estado} ({item.cantidad})
                  </span>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* 🧠 MENSAJE INTELIGENTE */}
        <p className="text-center text-sm text-gray-600 mt-4 max-w-xl mx-auto">
          {kpi < 50
            ? "Alto riesgo organizacional: muchos puestos clave no tienen sucesor identificado. Se requiere acción inmediata."
            : kpi < 80
              ? "Riesgo moderado: existe cobertura parcial de sucesión, pero hay oportunidades de mejora."
              : "Riesgo bajo: la organización cuenta con una planificación de sucesión sólida."}
        </p>

      </div>

    </div>
  )
}