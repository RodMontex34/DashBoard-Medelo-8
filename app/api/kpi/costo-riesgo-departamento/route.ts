import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT 
        d.NombreDepartamento AS departamento,
        SUM(f.CostoProyectadoReemplazo) AS costo
      FROM Fact_Sucesion f
      JOIN DimDepartamento d 
        ON f.DepartamentoKey = d.DepartamentoKey
      WHERE f.BrechaHabilidad > 20
      AND f.FlagSucesorListo = FALSE
      GROUP BY d.NombreDepartamento;
    `)

    return NextResponse.json({ ok: true, data: result.rows })

  } catch (error) {
    return NextResponse.json({ ok: false, error })
  }
}