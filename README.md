# Berkshire Mind — AI-Powered Financial RAG Assistant

## Overview

Berkshire Mind is an AI-powered financial assistant built using Mastra, Groq, and Retrieval-Augmented Generation (RAG) architecture.

The system ingests Berkshire Hathaway shareholder letters (1990–2024), processes them into searchable chunks, retrieves relevant financial context, and generates grounded responses using an AI agent.

This project demonstrates modern AI systems engineering concepts including:

* Agentic AI workflows
* Retrieval-Augmented Generation (RAG)
* Tool orchestration
* Stateful conversational memory
* Multi-document ingestion pipelines
* Grounded AI responses with citations
* Vector-search-ready architecture

---

# Features

## AI Agent Runtime

* Built using Mastra framework
* Stateful conversational AI agent
* Tool-augmented financial assistant
* Groq-powered inference

## Retrieval-Augmented Generation (RAG)

* Multi-PDF ingestion pipeline
* Chunking strategy for long financial documents
* Retrieval layer for grounded responses
* Citation-ready architecture

## Financial Intelligence System

* Berkshire Hathaway shareholder letters from 1990–2024
* Historical financial context retrieval
* Warren Buffett investment philosophy analysis
* Risk management and investing insights

## Memory & Conversation Context

* Multi-turn conversation support
* Context-aware responses
* Persistent conversational flow

## Engineering Features

* Modular architecture
* Observability support
* Logging system
* Extensible retrieval pipeline
* Future-ready vector search design

---

# Architecture

```txt
User Question
      ↓
Mastra AI Agent
      ↓
Retrieval Tool
      ↓
Search Berkshire Chunks
      ↓
Retrieve Relevant Context
      ↓
Groq LLM Response Generation
      ↓
Grounded Financial Answer
      ↓
Source Citations
```

---

# Tech Stack

| Layer              | Technology                     |
| ------------------ | ------------------------------ |
| AI Agent Framework | Mastra                         |
| LLM Provider       | Groq                           |
| Language           | TypeScript                     |
| Runtime            | Node.js                        |
| Database           | PostgreSQL / Supabase          |
| Vector Extension   | pgvector                       |
| Document Parsing   | LangChain PDF Loader           |
| Chunking           | RecursiveCharacterTextSplitter |
| Memory             | Mastra Memory                  |
| Observability      | Mastra Observability           |

---

# Project Structure

```txt
src/
├── mastra/
│   ├── agents/
│   ├── tools/
│   ├── workflows/
│   ├── scorers/
│   └── index.ts
│
├── rag/
│   ├── parser.ts
│   ├── chunker.ts
│   ├── search.ts
│   ├── retrieval.ts
│   ├── embeddings.ts
│   ├── store.ts
│   └── store-memory.ts
│
├── db.ts
└── test-groq.ts
```

---

# Retrieval Pipeline

## Step 1 — Document Ingestion

* Berkshire shareholder letters are loaded from the `/data` directory.
* PDFs are parsed into raw text.

## Step 2 — Chunking

* Documents are split into semantic chunks.
* Chunk overlap preserves contextual continuity.

## Step 3 — Retrieval

* User queries trigger the retrieval tool.
* Relevant document chunks are selected.
* Context is injected into the AI agent.

## Step 4 — Grounded Response Generation

* Groq LLM generates grounded responses.
* Citations reference original shareholder letters.

---

# Current Retrieval Strategy

The current implementation uses keyword-based retrieval with scoring.

The architecture is fully prepared for:

* OpenAI embeddings
* pgvector similarity search
* Semantic retrieval
* Vector-based ranking

---

# Future Improvements

## Semantic Vector Search

* OpenAI embedding integration
* pgvector similarity retrieval
* Improved semantic ranking

## Enhanced Citations

* Page-level citations
* Multi-source aggregation
* Confidence scoring

## Advanced Financial Analysis

* Trend analysis across decades
* Comparative investment philosophy tracking
* Financial event summarization

## Frontend Improvements

* Streaming responses
* Chat interface enhancements
* Retrieval visualization

---

# Example Questions

* What does Warren Buffett say about risk management?
* How has Berkshire viewed market volatility over decades?
* What investing principles appear repeatedly across shareholder letters?
* What changed in Berkshire’s airline investment stance?
* What does Buffett say about long-term investing?

---

# Running the Project

## Install Dependencies

```bash
npm install
```

## Start Development Server

```bash
npm run dev
```

## Open Mastra Studio

```txt
http://localhost:4111
```

---

# Key Engineering Concepts Demonstrated

* Agentic AI systems
* Retrieval-Augmented Generation (RAG)
* Tool orchestration
* Stateful conversational memory
* Grounded response generation
* Multi-document ingestion pipelines
* Financial document intelligence systems
* AI infrastructure architecture

---

# Author

Nikhil Mohite

---

# Status

Current Status: Functional AI-powered financial RAG assistant with multi-document retrieval and conversational memory.
