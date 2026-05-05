import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT 
        COUNT(*) AS empleados_en_riesgo
      FROM Fact_Sucesion
      WHERE BrechaHabilidad > 20
      AND FlagSucesorListo = FALSE;
    `)

    return NextResponse.json({
      ok: true,
      data: result.rows[0]
    })

  } catch (error) {
    return NextResponse.json({ ok: false, error })
  }
}