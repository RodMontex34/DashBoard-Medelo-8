"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
  PieChart, Pie
} from "recharts"

type ApiResponse<T> = {
  data: T
}

type DepartamentoBrecha = {
  departamento: string
  brecha: number
}

type PuestoBrecha = {
  puesto: string
  brecha: number
}

type DeptoCritico = {
  nombre: string
}

export function BrechaSection() {

  const [promedio, setPromedio] = useState(0)
  const [dataDepto, setDataDepto] = useState<DepartamentoBrecha[]>([])
  const [dataPuesto, setDataPuesto] = useState<PuestoBrecha[]>([])

  const [dep1, setDep1] = useState("")
  const [dep2, setDep2] = useState("")

  const [max, setMax] = useState(0)
  const [min, setMin] = useState(0)
  const [porcentaje, setPorcentaje] = useState(0)
  const [deptoCritico, setDeptoCritico] = useState<DeptoCritico | null>(null)

  // 🔹 FILTRO PARA PUESTOS
  const [p1, setP1] = useState("")
  const [p2, setP2] = useState("")

  const colores = [
    "#3b82f6", "#22c55e", "#f59e0b",
    "#ef4444", "#8b5cf6", "#14b8a6",
    "#ec4899", "#84cc16", "#f97316"
  ]

  useEffect(() => {
    fetch("/api/kpi/brecha")
      .then(res => res.json())
      .then((data: ApiResponse<{ brecha_promedio: number }>) => setPromedio(data.data.brecha_promedio))

    fetch("/api/kpi/brecha-departamento")
      .then(res => res.json())
      .then((data: ApiResponse<DepartamentoBrecha[]>) => setDataDepto(data.data))

    fetch("/api/kpi/brecha-puesto")
      .then(res => res.json())
      .then((data: ApiResponse<PuestoBrecha[]>) => setDataPuesto(data.data))

    fetch("/api/kpi/brecha-max")
      .then(res => res.json())
      .then((data: ApiResponse<{ max: number | string }>) => setMax(Number(data.data.max)))

    fetch("/api/kpi/brecha-min")
      .then(res => res.json())
      .then((data: ApiResponse<{ min: number | string }>) => setMin(Number(data.data.min)))

    fetch("/api/kpi/brecha-alta")
      .then(res => res.json())
      .then((data: ApiResponse<{ porcentaje: number | string }>) => setPorcentaje(Number(data.data.porcentaje)))

    fetch("/api/kpi/brecha-depto-critico")
      .then(res => res.json())
      .then((data: ApiResponse<DeptoCritico>) => setDeptoCritico(data.data))
  }, [])

  const departamentos = dataDepto.map(d => d.departamento)

  const dataComparacion = dataDepto.filter(
    d => d.departamento === dep1 || d.departamento === dep2
  )

  const val1 = dataDepto.find(d => d.departamento === dep1)?.brecha || 0
  const val2 = dataDepto.find(d => d.departamento === dep2)?.brecha || 0

  const diferencia =
    val1 && val2 ?
      Math.abs((val1 - val2) / val2) * 100 : 0

  // 🔹 PUESTOS (UNICOS)
  const puestos = [...new Set(dataPuesto.map(p => p.puesto))]

  // 🔥 FILTRO DE PUESTOS
  const dataPuestosFiltro = dataPuesto.filter(
    p => p.puesto === p1 || p.puesto === p2
  )

  // 🔥 ESTADO ORDEN
  const [orden, setOrden] = useState("desc")

  // 🔥 DATA ORDENADA
  const dataOrdenada = [...dataPuesto].sort((a, b) => {
    return orden === "desc"
      ? b.brecha - a.brecha
      : a.brecha - b.brecha
  })

  // 🔥 VALORES
  const valP1 = dataPuesto.find(p => p.puesto === p1)?.brecha || 0
  const valP2 = dataPuesto.find(p => p.puesto === p2)?.brecha || 0

  // 🔥 DIFERENCIA SEGURA
  const diferenciaPuestos =
    p1 && p2 && valP2 !== 0
      ? Math.abs(((valP1 - valP2) / valP2) * 100)
      : 0

  return (
    <div className="space-y-10">

      <h1 className="text-3xl font-bold text-center">
        Brecha de Habilidades
      </h1>

      {/* 🔥 KPIs SUPERIORES */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">

        {/* PROMEDIO */}
        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">Promedio</p>
            <h2 className={`text-5xl font-bold transition-all duration-500
              ${promedio > 20 ? "text-red-500" :
                promedio > 10 ? "text-yellow-500" :
                  "text-green-600"}
                `}>
              {promedio.toFixed(2)}
            </h2>
          </CardContent>
        </Card>

        {/* MAX */}
        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">Máxima</p>
            <h2 className={`
  text-2xl font-bold transition-all duration-500
  ${max > 20 ? "text-red-600" :
                max > 10 ? "text-yellow-500" :
                  "text-green-600"}
`}>
              {max.toFixed(2)}
            </h2>
          </CardContent>
        </Card>

        {/* MIN */}
        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">Mínima</p>
            <h2 className="text-2xl font-bold text-green-600">
              {min.toFixed(2)}
            </h2>
          </CardContent>
        </Card>

        {/* % ALTA */}
        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">% Alta Brecha</p>
            <h2 className="text-2xl font-bold text-yellow-500">
              {porcentaje.toFixed(2)}%
            </h2>
          </CardContent>
        </Card>

        {/* DEPTO CRITICO */}
        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500">Depto Crítico</p>
            <h2 className="text-lg font-bold text-red-600">
              {deptoCritico?.nombre || "—"}
            </h2>
          </CardContent>
        </Card>

      </div>

      {/* ================= KPI: DEPARTAMENTOS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* GENERAL */}
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <h2 className="text-center mb-4 font-semibold text-lg tracking-wide">
            Brecha por Departamento
          </h2>

          <div className="flex justify-center">
            <BarChart width={500} height={350} data={dataDepto}>
              <XAxis dataKey="departamento" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="brecha"
                animationDuration={800}
                animationEasing="ease-in-out"
              >
                {dataDepto.map((item, i) => {
                  let color = "#22c55e"

                  if (item.brecha > 20) color = "#ef4444"
                  else if (item.brecha > 10) color = "#f59e0b"

                  return (
                    <Cell
                      key={i}
                      fill={color}
                      className="hover:opacity-70 transition"
                    />
                  )
                })}
              </Bar>
            </BarChart>
          </div>
        </div>

        {/* COMPARACION */}
        <div className="bg-white p-4 rounded-xl shadow">

          <h2 className="text-center mb-4 font-semibold text-lg tracking-wide">
            Comparar Departamentos
          </h2>

          <div className="flex gap-2 mb-4">
            <select onChange={(e) => setDep1(e.target.value)} className="border p-2 w-full">
              <option>Depto 1</option>
              {departamentos.map((d, i) => <option key={i}>{d}</option>)}
            </select>

            <select onChange={(e) => setDep2(e.target.value)} className="border p-2 w-full">
              <option>Depto 2</option>
              {departamentos.map((d, i) => <option key={i}>{d}</option>)}
            </select>
          </div>

          <div className="text-right text-sm mb-2">
            {dep1 && dep2 && (
              <span>Diferencia: <strong>{diferencia.toFixed(2)}%</strong></span>
            )}
          </div>

          <div className="flex justify-center">
            <BarChart width={450} height={320} data={dataComparacion}>
              <XAxis dataKey="departamento" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="brecha">
                {dataComparacion.map((_, i) => (
                  <Cell key={i} fill={colores[i % colores.length]} />
                ))}
              </Bar>
            </BarChart>
          </div>

        </div>

      </div>


      {/* ================= KPI: PUESTOS ================= */}
      {/* 🔥 NUEVO KPI (IMPORTANTE) */}

      <div className="space-y-6">

        <h2 className="text-center mb-4 font-semibold text-lg tracking-wide">
          Brecha por Puesto
        </h2>

        {/* 🔥 GRAFICO PRINCIPAL (DONUT LIMPIO) */}

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h3 className="mb-4 font-semibold text-lg">
            Distribución de Brecha por Puesto
          </h3>
          {/* 🔥 SELECTOR DE ORDEN */}
          <div className="flex justify-end mb-4">
            <select
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="desc">🔽 Mayor Brecha</option>
              <option value="asc">🔼 Menor Brecha</option>
            </select>
          </div>

          {/* 🔥 GRID CORRECTO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">

            {/* 🟣 DONUT */}
            <div className="flex justify-center">
              <PieChart width={400} height={350}>
                <Pie
                  label={false} // 🔥 quitar labels
                  data={dataOrdenada}
                  dataKey="brecha"
                  nameKey="puesto"
                  outerRadius={130}
                  innerRadius={70}
                >
                  {dataOrdenada.map((_, i) => (
                    <Cell key={i} fill={colores[i % colores.length]} />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </div>

            {/* 🟢 LEYENDA (AHORA SÍ AL LADO) */}
            <div className="bg-white p-4 rounded-xl shadow max-h-[350px] overflow-auto hover:scale-105 transition">


              <h3 className="text-center font-semibold mb-4">
                Puestos
              </h3>

              <div className="space-y-2">
                {dataOrdenada.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">

                    {/* COLOR */}
                    <div
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: colores[i % colores.length] }}
                    />

                    {/* TEXTO */}
                    <span className="text-sm">
                      {item.puesto}
                    </span>

                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>

        {/* 🔥 FILTROS DE PUESTOS */}
        <div className="bg-white p-4 rounded-xl shadow">

          <h3 className="text-center font-semibold mb-4">
            Comparar Puestos
          </h3>

          <div className="flex gap-2 mb-4">

            {/* 🔥 SELECT 1 */}
            <select
              value={p1}
              onChange={(e) => setP1(e.target.value)}
              className="border p-2 w-full rounded"
            >
              <option value="">Puesto 1</option>
              {[...new Set(puestos)].map((p, i) => (
                <option key={i} value={p}>{p}</option>
              ))}
            </select>

            {/* 🔥 SELECT 2 */}
            <select
              value={p2}
              onChange={(e) => setP2(e.target.value)}
              className="border p-2 w-full rounded"
            >
              <option value="">Puesto 2</option>
              {[...new Set(puestos)].map((p, i) => (
                <option key={i} value={p}>{p}</option>
              ))}
            </select>
          </div>


          {/* 🔥 KPI VISUAL DE DIFERENCIA */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">

            {/* 🔵 IZQUIERDA: VALOR */}
            <div className="flex justify-center">
              <div className="bg-gray-100 rounded-xl p-6 text-center shadow w-full max-w-[200px]">
                {p1 && p2 ? (
                  <h2 className="text-4xl font-bold text-blue-600">
                    {diferenciaPuestos.toFixed(2)}%
                  </h2>
                ) : (
                  <span className="text-gray-500">
                    Selecciona 2 puestos
                  </span>
                )}
              </div>
            </div>

            {/* 📊 CENTRO: GRAFICO */}
            <div className="flex justify-center">
              <BarChart width={400} height={280} data={dataPuestosFiltro}>
                <XAxis dataKey="puesto" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="brecha">
                  {dataPuestosFiltro.map((_, i) => (
                    <Cell key={i} fill={colores[i % colores.length]} />
                  ))}
                </Bar>
              </BarChart>
            </div>

            {/* 📝 DERECHA: TEXTO */}
            <div className="flex justify-center">
              <div className="bg-gray-50 rounded-xl p-6 text-center shadow w-full max-w-[260px]">
                {p1 && p2 ? (
                  <p className="text-sm text-gray-700">
                    La diferencia de brecha entre <strong>{p1}</strong> y <strong>{p2}</strong> es de{" "}
                    <strong>{diferenciaPuestos.toFixed(2)}%</strong>.
                    Esto sugiere que uno de los puestos requiere mayor desarrollo de habilidades.
                  </p>
                ) : (
                  <span className="text-gray-400">
                    Elige dos puestos para comparar
                  </span>
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}