import { NextResponse } from "next/server"
import  pool  from "@/lib/db"

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT 
        (SUM(CASE WHEN FlagSucesorListo = TRUE THEN 1 ELSE 0 END) * 100.0 
        / COUNT(*)) AS tasa_sucesion
      FROM Fact_Sucesion;
    `)

    return NextResponse.json({
      ok: true,
      data: result.rows[0]
    })

  } catch (error) {
    return NextResponse.json({ ok: false, error })
  }
}