import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET(request: Request) {

  // 🔥 CAPTURAR PARAMETRO (FILTRO)
  const { searchParams } = new URL(request.url)
  const depto = searchParams.get("depto")

  // 🔥 QUERY DINÁMICA
  const result = await pool.query(`
    SELECT 
      AVG(f.BrechaHabilidad) AS brecha,
      
      (SUM(CASE WHEN f.FlagSucesorListo = TRUE THEN 1 ELSE 0 END) * 100.0 
       / COUNT(*)) AS tasa_sucesion,

      COUNT(*) FILTER (
        WHERE f.BrechaHabilidad > 20 
        AND f.FlagSucesorListo = FALSE
      ) AS empleados_riesgo,

      SUM(f.CostoProyectadoReemplazo) FILTER (
        WHERE f.BrechaHabilidad > 20 
        AND f.FlagSucesorListo = FALSE
      ) AS costo_riesgo,

      COUNT(*) FILTER (
        WHERE f.FlagSucesorListo = FALSE
      ) AS puestos_criticos

    FROM Fact_Sucesion f
    JOIN DimDepartamento d 
      ON f.DepartamentoKey = d.DepartamentoKey

    WHERE ($1::text IS NULL OR d.NombreDepartamento = $1)
  `, [depto || null])

  return NextResponse.json({
    ok: true,
    data: {
      brecha: Number(result.rows[0].brecha) || 0,
      tasa: Number(result.rows[0].tasa_sucesion) || 0,
      riesgo: Number(result.rows[0].empleados_riesgo) || 0,
      costo: Number(result.rows[0].costo_riesgo) || 0,
      criticos: Number(result.rows[0].puestos_criticos) || 0
    }
  })
}