import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { parsePDF } from "./parser.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
import { chunkText } from "./chunker.js";

export let documentChunks: {
  content: string;
  metadata: {
    source: string;
    chunkIndex: number;
  };
}[] = [];

export async function loadDocuments() {
  const dataFolder = path.resolve(__dirname, "../../src/data");

  const files = fs
    .readdirSync(dataFolder)
    .filter((file) => file.endsWith(".pdf"));

  console.log("PDF Files Found:", files.length);

  for (const file of files) {
    console.log(`Loading ${file}...`);

    const pdfPath = path.join(dataFolder, file);

    const text = await parsePDF(pdfPath);

    const chunks = await chunkText(text);

    const preparedChunks = chunks.map((chunk, index) => ({
      content: chunk,
      metadata: {
        source: file,
        chunkIndex: index,
      },
    }));

    documentChunks.push(...preparedChunks);

    console.log(
      `${file} Loaded → ${preparedChunks.length} chunks`
    );
  }

  console.log(
    "\nTOTAL DOCUMENT CHUNKS:",
    documentChunks.length
  );
}