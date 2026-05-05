import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT 
        CASE 
          WHEN BrechaHabilidad > 30 AND FlagSucesorListo = FALSE THEN 'Alto'
          WHEN BrechaHabilidad > 15 THEN 'Medio'
          ELSE 'Bajo'
        END AS nivel,
        COUNT(*) AS cantidad
      FROM Fact_Sucesion
      GROUP BY nivel;
    `)

    return NextResponse.json({
      ok: true,
      data: result.rows
    })

  } catch (error) {
    return NextResponse.json({ ok: false, error })
  }
}