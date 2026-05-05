import pool from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  const result = await pool.query(`
    SELECT 
      COUNT(*) AS riesgo_alto
    FROM Fact_Sucesion
    WHERE BrechaHabilidad > 30
    AND FlagSucesorListo = FALSE;
  `)

  return NextResponse.json({ data: result.rows[0] })
}