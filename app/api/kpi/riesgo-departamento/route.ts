import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT 
        d.NombreDepartamento as departamento,
        (SUM(CASE WHEN f.FlagSucesorListo = TRUE THEN 1 ELSE 0 END) * 100.0 
        / COUNT(*)) AS tasa
      FROM Fact_Sucesion f
      JOIN DimDepartamento d 
        ON f.DepartamentoKey = d.DepartamentoKey
      GROUP BY d.NombreDepartamento;
    `)

    return NextResponse.json({
      ok: true,
      data: result.rows
    })

  } catch (error) {
    return NextResponse.json({ ok: false, error })
  }
}