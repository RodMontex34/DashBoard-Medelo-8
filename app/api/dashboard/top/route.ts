import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {

  const deptoBrecha = await pool.query(`
    SELECT d.NombreDepartamento, AVG(f.BrechaHabilidad) AS valor
    FROM Fact_Sucesion f
    JOIN DimDepartamento d ON f.DepartamentoKey = d.DepartamentoKey
    GROUP BY d.NombreDepartamento
    ORDER BY valor DESC
    LIMIT 1;
  `)

  const deptoRiesgo = await pool.query(`
    SELECT d.NombreDepartamento, COUNT(*) AS valor
    FROM Fact_Sucesion f
    JOIN DimDepartamento d ON f.DepartamentoKey = d.DepartamentoKey
    WHERE f.FlagSucesorListo = FALSE
    GROUP BY d.NombreDepartamento
    ORDER BY valor DESC
    LIMIT 1;
  `)

  const puestoCritico = await pool.query(`
    SELECT p.NombrePuesto, COUNT(*) AS valor
    FROM Fact_Sucesion f
    JOIN DimPuesto p ON f.PuestoKey = p.PuestoKey
    WHERE f.FlagSucesorListo = FALSE
    GROUP BY p.NombrePuesto
    ORDER BY valor DESC
    LIMIT 1;
  `)

  return NextResponse.json({
    ok: true,
    data: {
      brecha: deptoBrecha.rows[0],
      riesgo: deptoRiesgo.rows[0],
      puesto: puestoCritico.rows[0]
    }
  })
}