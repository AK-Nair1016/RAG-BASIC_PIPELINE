

import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbedding.js";
import { storeEmbeddings } from "./storeEmbedding.js";

const filePath = new URL("../docs/sam.txt", import.meta.url);

//loading
const data = await loadDocument(filePath);

//chunking
const chunks=chunkDocument(data);

//embedding
const embeddings =  await createEmbeddings(chunks);

//storing
await storeEmbeddings(filePath, chunks, embeddings);
