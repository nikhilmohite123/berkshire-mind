import path from "path";

import { parsePDF } from "./parser.js";
import { chunkText } from "./chunker.js";

async function ingest() {
  const pdfPath = path.resolve("./data/2019.pdf");

  const text = await parsePDF(pdfPath);

  const chunks = await chunkText(text);

  console.log("Chunks ready:", chunks.length);

  const preparedChunks = chunks.map((chunk, index) => ({
    content: chunk,
    metadata: {
      source: "2019.pdf",
      chunkIndex: index,
    },
  }));

  console.log("\nPrepared Total:", preparedChunks.length);

  console.log("\nSample:\n");

  console.log(preparedChunks[0]);
}

ingest();