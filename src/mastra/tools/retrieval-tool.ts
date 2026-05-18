// import { createTool } from "@mastra/core/tools";

// import { z } from "zod";

// export const retrievalTool = createTool({
//   id: "retrieve-berkshire-data",

//   description: `
// Use this tool whenever the user asks questions about:
// - Berkshire Hathaway
// - Warren Buffett
// - shareholder letters
// - investing philosophy
// - financial performance
// - risk management
// - Apple investment
// - long-term investing
// `,

//   inputSchema: z.object({
//     question: z.string(),
//   }),

//   outputSchema: z.object({
//     context: z.string(),
//   }),

//   execute: async ({ question }) => {
//     console.log("\nTOOL CALLED\n");

//     console.log("QUESTION:", question);

//     return {
//       context: `
// Berkshire Hathaway emphasizes:
// - long-term investing
// - business quality
// - disciplined capital allocation
// - risk management
// - patience in markets
// `,
//     };
//   },

// });

import { createTool } from "@mastra/core/tools";

import { z } from "zod";

import { keywordSearch } from "../../rag/search.js";

export const retrievalTool = createTool({
  id: "retrieve-berkshire-data",

  description: `
Use this tool whenever the user asks about:
- Berkshire Hathaway
- Warren Buffett
- investing
- shareholder letters
- financial performance
`,

  inputSchema: z.object({
    question: z.string(),
  }),

  outputSchema: z.object({
    context: z.string(),
  }),

  execute: async ({ question }) => {
    console.log("\nTOOL CALLED\n");

    const results = keywordSearch(question);

   const combinedContext = results
  .map(
    (r) => `
SOURCE:
File: ${r.metadata.source}
Chunk: ${r.metadata.chunkIndex}

CONTENT:
${r.content}
`
  )
  .join("\n\n");

    return {
      context:
        combinedContext ||
        "No relevant Berkshire information found.",
    };
  },
});