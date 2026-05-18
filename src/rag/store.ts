import { pool } from "../db.js";

export async function storeDocument(
  content: string,
  embedding: number[],
  metadata: Record<string, any>
) {
  await pool.query(
    `
    INSERT INTO documents (content, embedding, metadata)
    VALUES ($1, $2, $3)
    `,
    [content, JSON.stringify(embedding), metadata]
  );
}