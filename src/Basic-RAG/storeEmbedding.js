import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

import { VECTOR_DIMENSION } from "./config.js";

import { createHash } from "node:crypto";

const qdrant = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY,
});

const { exists } = await qdrant.collectionExists("basic-rag-pipeline");

if (!exists) {
  await qdrant.createCollection("basic-rag-pipeline", {
    vectors: { size: VECTOR_DIMENSION, distance: "Cosine" },
  });
}

// Same text -> same UUID, so re-running overwrites points instead of duplicating them.
function chunkId(text) {
  const h = createHash("sha256").update(text).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20, 32)}`;
}

export async function storeEmbeddings(filePath, chunks, embeddings) {
  const points = chunks.map((chunk, index) => ({
    id: chunkId(chunk),
    vector: embeddings[index],
    payload: { text: chunk, filePath: String(filePath), paragraphIndex: index + 1 },
  }));

  console.log(`Storing ${points.length} embeddings in Qdrant...`);

  await qdrant.upsert("basic-rag-pipeline", { points });
}
