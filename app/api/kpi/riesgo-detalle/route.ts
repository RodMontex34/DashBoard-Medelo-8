import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT 
        CASE 
          WHEN FlagSucesorListo = TRUE THEN 'Con sucesor'
          ELSE 'Sin sucesor'
        END as estado,
        COUNT(*) as cantidad
      FROM Fact_Sucesion
      GROUP BY FlagSucesorListo;
    `)

    return NextResponse.json({
      ok: true,
      data: result.rows
    })

  } catch (error) {
    return NextResponse.json({ ok: false, error })
  }
}