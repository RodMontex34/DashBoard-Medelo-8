import pool from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  const result = await pool.query(`
    SELECT 
      (COUNT(*) * 100.0 / (SELECT COUNT(*) FROM Fact_Sucesion)) AS porcentaje_riesgo
    FROM Fact_Sucesion
    WHERE BrechaHabilidad > 20
    AND FlagSucesorListo = FALSE;
  `)

  return NextResponse.json({ data: result.rows[0] })
}