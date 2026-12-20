export const VECTOR_DIMENSION = 768;

export const EMBEDDING_MODEL_NAME = "gemini-embedding-001";

// Resolved relative to this file, so they work no matter which folder you run node from.
export const DOCUMENT_PATHS = [
  new URL("../docs/sam.txt", import.meta.url),
];
