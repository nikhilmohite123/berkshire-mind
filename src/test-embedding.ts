import path from "path";

import { parsePDF } from "./rag/parser.js";
import { chunkText } from "./rag/chunker.js";
import { createEmbedding } from "./rag/embeddings.js";

async function main() {
  const pdfPath = path.resolve("./data/2019.pdf");

  const text = await parsePDF(pdfPath);

  const chunks =await chunkText(text);

  console.log("Creating embedding...\n");

  const embedding = await createEmbedding(chunks[0]);

  console.log("Embedding Length:", embedding.length);

  console.log(embedding.slice(0, 10));
}

main();