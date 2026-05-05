import pool from "@/lib/db"

export async function GET() {
  const result = await pool.query(`
    SELECT AVG(BrechaHabilidad) AS brecha_promedio
    FROM Fact_Sucesion
  `)

  return Response.json({
    data: {
      brecha_promedio: Number(result.rows[0].brecha_promedio)
    }
  })
}