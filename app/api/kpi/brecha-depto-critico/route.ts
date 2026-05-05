import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {

  const result = await pool.query(`
    SELECT d.NombreDepartamento, AVG(f.BrechaHabilidad) AS brecha
    FROM Fact_Sucesion f
    JOIN DimDepartamento d 
      ON f.DepartamentoKey = d.DepartamentoKey
    GROUP BY d.NombreDepartamento
    ORDER BY brecha DESC
    LIMIT 1;
  `)

  return NextResponse.json({
    ok: true,
    data: {
      nombre: result.rows[0]?.nombredepartamento || "—",
      brecha: Number(result.rows[0]?.brecha) || 0
    }
  })
}