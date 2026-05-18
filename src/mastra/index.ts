import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { DuckDBStore } from "@mastra/duckdb";
import { MastraCompositeStore } from '@mastra/core/storage';
import { loadDocuments } from "../rag/store-memory";
import {
  Observability,
  MastraStorageExporter,
  MastraPlatformExporter,
  SensitiveDataFilter
} from '@mastra/observability';

import { weatherWorkflow } from './workflows/weather-workflow';

import { weatherAgent } from './agents/weather-agent';
import { berkshireAgent } from './agents/berkshire-agent';

import {
  toolCallAppropriatenessScorer,
  completenessScorer,
  translationScorer
} from './scorers/weather-scorer';

await loadDocuments();
export const mastra = new Mastra({
  workflows: {
    weatherWorkflow,
  },

  agents: {
    weatherAgent,
    berkshireAgent,
  },

  scorers: {
    toolCallAppropriatenessScorer,
    completenessScorer,
    translationScorer,
  },

  storage: new MastraCompositeStore({
    id: 'composite-storage',

    default: new LibSQLStore({
      id: "mastra-storage",
      url: "file:./mastra.db",
    }),

    domains: {
      observability: await new DuckDBStore().getStore('observability'),
    }
  }),

  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
  }),

  observability: new Observability({
    configs: {
      default: {
        serviceName: 'mastra',

        exporters: [
          new MastraStorageExporter(),
          new MastraPlatformExporter(),
        ],

        spanOutputProcessors: [
          new SensitiveDataFilter(),
        ],
      },
    },
  }),
});