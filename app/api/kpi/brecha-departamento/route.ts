import pool from "@/lib/db"

export async function GET() {
  const result = await pool.query(`
    SELECT 
      d.NombreDepartamento,
      AVG(f.BrechaHabilidad) AS brecha
    FROM Fact_Sucesion f
    JOIN DimDepartamento d 
      ON f.DepartamentoKey = d.DepartamentoKey
    GROUP BY d.NombreDepartamento
  `)

  return Response.json({
    data: result.rows.map(row => ({
      departamento: row.nombredepartamento,
      brecha: Number(row.brecha)
    }))
  })
}