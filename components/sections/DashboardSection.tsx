"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from "recharts"

type DashboardData = {
  brecha: number
  tasa: number
  riesgo: number
  costo: number
  criticos: number
}

type TopItem = {
  nombredepartamento: string
}

type TopData = {
  brecha?: TopItem
  riesgo?: TopItem
  puesto?: { nombrepuesto: string }
}

export function DashboardSection() {

  const [data, setData] = useState<DashboardData | null>(null)
  const [top, setTop] = useState<TopData | null>(null)

  // 🔴 DATA PRINCIPAL
  useEffect(() => {
    fetch("/api/dashboard/resumen?depto=")
      .then(res => res.json())
      .then((d: { data: DashboardData }) => setData(d.data))
  }, [])

  // 🔵 TOP (NO CAMBIA)
  useEffect(() => {
    fetch("/api/dashboard/top")
      .then(res => res.json())
      .then((d: { data: TopData }) => setTop(d.data))
  }, [])

  if (!data) return <p>Cargando...</p>

  // 🔥 SEMÁFORO
  const nivel =
    data.tasa >= 80 ? "Bajo riesgo" :
      data.tasa >= 50 ? "Riesgo medio" :
        "Alto riesgo"

  const color =
    data.tasa >= 80 ? "text-green-600" :
      data.tasa >= 50 ? "text-yellow-500" :
        "text-red-600"

  // 🔥 DATA RESUMEN GRAFICO
  const resumenGrafico = [
    { nombre: "Brecha", valor: data.brecha },
    { nombre: "Riesgo", valor: data.riesgo },
    { nombre: "Costo", valor: data.costo / 1000 }, // escala
    { nombre: "Críticos", valor: data.criticos }
  ]

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold text-center">
        Dashboard General
      </h1>

      

      {/* 🔴 KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">

        <Card>
          <CardContent className="p-6 text-center">
            <p>Brecha</p>
            <h2 className="text-2xl font-bold">
              {data.brecha.toFixed(2)}
            </h2>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <p>Sucesión</p>

            <h2 className="text-2xl font-bold">
              {data.tasa.toFixed(2)}%
            </h2>

            {/* 🔥 BARRA VISUAL */}
            <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
              <div
                className="h-3 rounded-full transition-all duration-500"
                style={{
                  width: `${data.tasa}%`,
                  backgroundColor:
                    data.tasa >= 80 ? "#22c55e" :
                      data.tasa >= 50 ? "#f59e0b" :
                        "#ef4444"
                }}
              />
            </div>

          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <p>En riesgo</p>
            <h2 className="text-2xl font-bold text-red-600">
              {data.riesgo}
            </h2>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <p>Costo riesgo</p>
            <h2 className="text-2xl font-bold text-yellow-600">
              ${data.costo}
            </h2>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <p>Críticos</p>
            <h2 className="text-2xl font-bold text-red-700">
              {data.criticos}
            </h2>
          </CardContent>
        </Card>

      </div>

      {/* 🟡 SEMÁFORO */}
      <div className="text-center">
        <h2 className={`text-xl font-bold ${color}`}>
          {nivel}
        </h2>
      </div>

      {/* 🔵 TOP PROBLEMAS */}
      {top && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <Card>
            <CardContent className="p-6 text-center">
              <p>Depto mayor brecha</p>
              <h2 className="font-bold">
                {top.brecha?.nombredepartamento}
              </h2>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <p>Depto más riesgo</p>
              <h2 className="font-bold">
                {top.riesgo?.nombredepartamento}
              </h2>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <p>Puesto crítico</p>
              <h2 className="font-bold">
                {top.puesto?.nombrepuesto}
              </h2>
            </CardContent>
          </Card>

        </div>
      )}

      {/* 🟢 GRAFICO RESUMEN */}
      <div className="bg-white p-4 rounded-xl shadow">

        <h2 className="text-center mb-4 font-semibold">
          Resumen General
        </h2>

        <div className="flex justify-center">
          <BarChart width={600} height={300} data={resumenGrafico}>
            <XAxis dataKey="nombre" />
            <YAxis />
            <Tooltip />

            <Bar dataKey="valor">
              {resumenGrafico.map((item, i) => {
                let color = "#22c55e"

                if (item.nombre === "Riesgo") color = "#ef4444"
                if (item.nombre === "Costo") color = "#f59e0b"
                if (item.nombre === "Críticos") color = "#dc2626"

                return <Cell key={i} fill={color} />
              })}
            </Bar>

          </BarChart>
        </div>

      </div>

      {/* 🟣 INSIGHT AUTOMÁTICO */}
      <p className="text-center text-sm text-gray-600">

        {data.tasa < 50
          ? "La organización presenta un alto riesgo debido a baja cobertura de sucesión y alta brecha."
          : data.tasa < 80
            ? "Existe riesgo moderado. Se recomienda fortalecer planes de sucesión y desarrollo."
            : "La organización se encuentra en un estado saludable con buena cobertura de sucesión."}

      </p>

    </div>
  )
}