import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {

  const result = await pool.query(`
    SELECT MAX(BrechaHabilidad) AS brecha_maxima
    FROM Fact_Sucesion;
  `)

  return NextResponse.json({
    ok: true,
    data: {
      max: Number(result.rows[0].brecha_maxima) || 0
    }
  })
}