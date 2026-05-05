"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { GaugeChart } from "@/components/ui/GaugeChart"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from "recharts"

type Depto = {
  departamento: string
  costo: number
}

type Puesto = {
  puesto: string
  costo: number
}

type ApiResponse<T> = {
  data: T
}

type CostoTotalResponse = {
  costo_total: number | string
}

type CostoRiesgoResponse = {
  costo_en_riesgo: number | string
}

type CostoPromedioResponse = {
  costo_promedio: number | string
}

type CostoDepartamentoItem = {
  departamento: string
  costo: number | string
}

type CostoPuestoItem = {
  puesto: string
  costo: number | string
}

type DepartamentoItem = {
  departamento: string
}

export function CostosSection() {

  const [total, setTotal] = useState(0)
  const [riesgo, setRiesgo] = useState(0)
  const [promedio, setPromedio] = useState(0)

  const [dataDepto, setDataDepto] = useState<Depto[]>([])
  const [dataPuesto, setDataPuesto] = useState<Puesto[]>([])

  const [departamento, setDepartamento] = useState("")
  const [listaDeptos, setListaDeptos] = useState<string[]>([])

  // 🔥 KPIs + GRAFICOS (REACCIONAN AL FILTRO)
  useEffect(() => {

    fetch(`/api/kpi/costo${departamento ? `?departamento=${departamento}` : ""}`)
      .then(res => res.json())
      .then((data: ApiResponse<CostoTotalResponse>) => setTotal(Number(data.data.costo_total) || 0))

    fetch(`/api/kpi/costo-riesgo${departamento ? `?departamento=${departamento}` : ""}`)
      .then(res => res.json())
      .then((data: ApiResponse<CostoRiesgoResponse>) => setRiesgo(Number(data.data.costo_en_riesgo) || 0))

    fetch(`/api/kpi/costo-promedio${departamento ? `?departamento=${departamento}` : ""}`)
      .then(res => res.json())
      .then((data: ApiResponse<CostoPromedioResponse>) => setPromedio(Number(data.data.costo_promedio) || 0))

    fetch(`/api/kpi/costo-departamento${departamento ? `?departamento=${departamento}` : ""}`)
      .then(res => res.json())
      .then((data: ApiResponse<CostoDepartamentoItem[]>) => {
        const limpio = data.data.map((item) => ({
          departamento: item.departamento,
          costo: Number(item.costo)
        }))
        setDataDepto(limpio)
      })

    fetch(`/api/kpi/costo-puesto${departamento ? `?departamento=${departamento}` : ""}`)
      .then(res => res.json())
      .then((data: ApiResponse<CostoPuestoItem[]>) => {
        const limpio = data.data.map((item) => ({
          puesto: item.puesto,
          costo: Number(item.costo)
        }))
        setDataPuesto(limpio)
      })

  }, [departamento])

  // 🔥 LISTA DE DEPARTAMENTOS (INDEPENDIENTE)
  useEffect(() => {
    fetch("/api/kpi/brecha-departamento")
      .then(res => res.json())
      .then((data: ApiResponse<DepartamentoItem[]>) => {
        const lista = data.data
          .map((d) => d.departamento)
          .sort()
        setListaDeptos(lista)
      })
  }, [])

  const porcentaje = total > 0 ? (riesgo / total) * 100 : 0

  const topPuestos = [...dataPuesto]
    .sort((a, b) => b.costo - a.costo)
    .slice(0, 5)

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold text-center">
        Costos Proyectados
      </h1>


      {/* 🔥 KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <Card className="hover:scale-105 transition">
          <CardContent className="p-6 text-center rounded-xl">
            <p className="text-sm">Costo Total</p>
            <h2 className="text-2xl font-bold">
              ${total.toLocaleString()}
            </h2>
          </CardContent>
        </Card>

        <Card className="hover:scale-105 transition">
          <CardContent className="p-6 text-center rounded-xl">
            <p className="text-sm">Costo en Riesgo</p>
            <h2 className="text-2xl font-bold text-red-600">
              ${riesgo.toLocaleString()}
            </h2>
          </CardContent>
        </Card>

        <Card className="hover:scale-105 transition">
          <CardContent className="p-6 text-center rounded-xl">
            <p className="text-sm">% Riesgo</p>
            <h2 className="text-2xl font-bold text-yellow-600">
              {porcentaje.toFixed(2)}%
            </h2>
          </CardContent>
        </Card>

        <Card className="hover:scale-105 transition">
          <CardContent className="p-6 text-center rounded-xl">
            <p className="text-sm">Costo Promedio</p>
            <h2 className="text-2xl font-bold text-blue-600">
              ${promedio.toLocaleString()}
            </h2>
          </CardContent>
        </Card>

      </div>

      {/* 🔴 MENSAJE */}
      <div className={`
        p-4 rounded-xl text-center font-semibold shadow
        ${porcentaje > 50 ? "bg-red-100 text-red-700" :
          porcentaje > 20 ? "bg-yellow-100 text-yellow-700" :
            "bg-green-100 text-green-700"}
      `}>
        {porcentaje > 50
          ? "🔴 Alto riesgo: gran parte del costo está en puestos sin sucesión."
          : porcentaje > 20
            ? "🟡 Riesgo moderado: existen áreas con impacto financiero."
            : "🟢 Riesgo bajo: planificación adecuada."}
      </div>

      {/* 📊 DEPARTAMENTO */}

      <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
        {/* 🔥 FILTRO CORREGIDO */}
        <div className="flex justify-end">
          <select
            value={departamento}
            onChange={(e) => setDepartamento(e.target.value)}
            className="border p-2 rounded shadow-sm"
          >
            <option value="">Todos los departamentos</option>

            {listaDeptos.map((d, i) => (
              <option key={i} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <h2 className="text-center mb-4 font-semibold">
          Costo por Departamento
        </h2>

        <div className="flex justify-center w-full">
          <BarChart width={600} height={300} data={dataDepto}>
            <XAxis dataKey="departamento" />
            <YAxis />
            <Tooltip />

            <Bar dataKey="costo">
              {dataDepto.map((_, i) => (
                <Cell key={i} fill={`hsl(${i * 40},70%,50%)`} />
              ))}
            </Bar>

          </BarChart>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* 📊 TOP 5 (75%) */}
        <div className="md:col-span-3 bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-center mb-4 font-semibold">
            Top 5 Costos por Puesto
          </h2>

          <div className="flex justify-center">
            <BarChart width={700} height={300} data={topPuestos}>
              <XAxis dataKey="puesto" />
              <YAxis />
              <Tooltip />

              <Bar dataKey="costo">
                {topPuestos.map((item, i) => {
                  let color = "#22c55e"

                  if (item.costo > 80000) color = "#ef4444"
                  else if (item.costo > 40000) color = "#f59e0b"

                  return <Cell key={i} fill={color} />
                })}
              </Bar>

            </BarChart>
          </div>
        </div>

        {/* 📈 GAUGE (25%) */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex flex-col items-center justify-center">

          <h2 className="text-center font-semibold text-gray-700 mb-2">
            % Costo en Riesgo
          </h2>

          <GaugeChart value={porcentaje} />

          {/* 🔥 TEXTO EXTRA */}
          <p className="text-xs text-gray-500 mt-3 text-center">
            Proporción del costo total sin sucesor
          </p>

        </div>
      </div>
    </div>
  )
} 
