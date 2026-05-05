import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT COUNT(*) AS sin_sucesor
      FROM Fact_Sucesion
      WHERE FlagSucesorListo = FALSE;
    `)

    return NextResponse.json({
      ok: true,
      data: result.rows[0]
    })

  } catch (error) {
    return NextResponse.json({ ok: false, error })
  }
}