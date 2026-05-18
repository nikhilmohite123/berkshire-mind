import path from "path";
import { parsePDF } from "./rag/parser.js";
import { chunkText } from "./rag/chunker.js";

async function main() {
  const pdfPath = path.resolve("./data/2019.pdf");

  const text = await parsePDF(pdfPath);

  console.log("TEXT LENGTH:", text.length);

  const chunks = await chunkText(text);

  console.log("TOTAL CHUNKS:", chunks.length);

  console.log("\nFIRST CHUNK:\n");

  console.log(chunks[0]);
}

main();