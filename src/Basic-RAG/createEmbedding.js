import {GoogleGenAI} from "@google/genai"
import "dotenv/config";
import { EMBEDDING_MODEL_NAME, VECTOR_DIMENSION } from "./config.js";

const ai=new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});


function normalize(values) {
  const norm = Math.hypot(...values);
  return norm === 0 ? values : values.map((v) => v / norm);
}

export async function createEmbeddings(chunk, isQuery = false){
    const contents= chunk.map((c)=> (typeof c=== "string"? c: c.text));

    const Response = await ai.models.embedContent({
        model: EMBEDDING_MODEL_NAME,
        contents,
        config: {
            taskType: isQuery ? "RETRIEVAL_QUERY": "RETRIEVAL_DOCUMENT",
            outputDimensionality: VECTOR_DIMENSION,
        },
    });
    const embeddings = Response.embeddings.map((e)=> normalize(e.values));
    console.log(`Generated ${embeddings.length} embeddings (${VECTOR_DIMENSION} dims)`);
    console.log(embeddings)
    return embeddings; 
}
