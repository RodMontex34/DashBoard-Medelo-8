import pool from "@/lib/db"

export async function GET() {
  const result = await pool.query(`
  SELECT 
    REGEXP_REPLACE(p.NombrePuesto, '[0-9]+', '') AS NombrePuesto,
    AVG(f.BrechaHabilidad) AS brecha
  FROM Fact_Sucesion f
  JOIN DimPuesto p 
    ON f.PuestoKey = p.PuestoKey
  GROUP BY REGEXP_REPLACE(p.NombrePuesto, '[0-9]+', '')
  ORDER BY NombrePuesto
`)

  return Response.json({
    data: result.rows.map(row => ({
      puesto: row.nombrepuesto,
      brecha: Number(row.brecha)
    }))
  })
}