import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {

  const result = await pool.query(`
    SELECT 
      (COUNT(*) FILTER (WHERE BrechaHabilidad > 20) * 100.0 / COUNT(*)) AS porcentaje
    FROM Fact_Sucesion;
  `)

  return NextResponse.json({
    ok: true,
    data: {
      porcentaje: Number(result.rows[0].porcentaje) || 0
    }
  })
}