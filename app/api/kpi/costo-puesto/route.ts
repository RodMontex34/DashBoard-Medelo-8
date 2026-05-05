import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET(req: Request) {
  try {

    const { searchParams } = new URL(req.url)
    const depto = searchParams.get("departamento")

    let query = `
      SELECT 
        p.NombrePuesto AS puesto,
        SUM(f.CostoProyectadoReemplazo) AS costo
      FROM Fact_Sucesion f
      JOIN DimPuesto p 
        ON f.PuestoKey = p.PuestoKey
      JOIN DimDepartamento d
        ON f.DepartamentoKey = d.DepartamentoKey
    `

    if (depto) {
      query += ` WHERE d.NombreDepartamento = '${depto}'`
    }

    query += ` GROUP BY p.NombrePuesto`

    const result = await pool.query(query)

    return NextResponse.json({ ok: true, data: result.rows })

  } catch (error) {
    return NextResponse.json({ ok: false, error })
  }
}