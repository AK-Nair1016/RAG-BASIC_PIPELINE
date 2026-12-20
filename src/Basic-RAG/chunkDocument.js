export function chunkDocument(text){
    const chunks=text.split("\r\n\r\n");
    console.log("================DOCUMEN CHUNKED INTO", chunks.length,"CHUNKS================.");
    return chunks
}