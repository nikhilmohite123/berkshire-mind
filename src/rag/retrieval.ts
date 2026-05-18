import { pool } from "../db.js";

export async function searchDocuments(
  embedding: number[],
  limit = 5
) {
  const result = await pool.query(
    `
    SELECT
      content,
      metadata,
      embedding <=> $1 AS distance
    FROM documents
    ORDER BY distance
    LIMIT $2
    `,
    [JSON.stringify(embedding), limit]
  );

  return result.rows;
}