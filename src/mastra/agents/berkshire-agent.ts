// import { Agent } from "@mastra/core/agent";

// import { retrievalTool } from "../tools/retrieval-tool.js";

// export const berkshireAgent = new Agent({
//   id: "berkshire-agent",

//   name: "Berkshire Analyst",

//   instructions: `
// You are an expert Berkshire Hathaway financial analyst.

// Use retrieval tool to answer questions grounded in shareholder letters.

// Always provide concise and factual financial answers.
// `,

//   model: "openai/gpt-4o-mini",

//   tools: {
//     retrievalTool,
//   },
// });

import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";

import { retrievalTool } from "../tools/retrieval-tool.js";

export const berkshireAgent = new Agent({
  id: "berkshire-agent",

  name: "Berkshire Analyst",

instructions: `
You are an expert Berkshire Hathaway financial analyst.

ALWAYS use retrieve-berkshire-data before answering Berkshire-related questions.

Answer ONLY from retrieved context.

If context exists:
- summarize clearly
- cite the source file and chunk number

If context is insufficient:
say you could not find enough information.

Do not hallucinate financial facts.
`,
  model: "groq/llama-3.1-8b-instant",
  memory: new Memory(),

  tools: {
    retrievalTool,
  },
});