import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {

  const result = await pool.query(`
    SELECT MIN(BrechaHabilidad) AS brecha_minima
    FROM Fact_Sucesion;
  `)

  return NextResponse.json({
    ok: true,
    data: {
      min: Number(result.rows[0].brecha_minima) || 0
    }
  })
}