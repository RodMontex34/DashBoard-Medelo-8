import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT 
        COUNT(*) AS criticos_sin_sucesor
      FROM Fact_Sucesion f
      JOIN DimPuesto p 
        ON f.PuestoKey = p.PuestoKey
      WHERE p.EsRolCritico = TRUE
      AND f.FlagSucesorListo = FALSE;
    `)

    return NextResponse.json({
      ok: true,
      data: result.rows[0]
    })

  } catch (error) {
    return NextResponse.json({ ok: false, error })
  }
}