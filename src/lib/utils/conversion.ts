export const TEXT_CHUNK_SIZE = 512 * 1024; // 512 KB text chunks (safe for memory + speed)
export const BINARY_CHUNK_SIZE = TEXT_CHUNK_SIZE * 8; // corresponding bits for binary (always multiple of 8)

export function textChunkToBinary(chunk: string): string {
	const encoder = new TextEncoder();
	const bytes = encoder.encode(chunk);
	const binParts: string[] = new Array(bytes.length);
	for (let i = 0; i < bytes.length; i++) {
		binParts[i] = bytes[i].toString(2).padStart(8, '0');
	}
	return binParts.join('');
}

export function binaryChunkToText(binChunk: string): string {
	if (binChunk.length % 8 !== 0) {
		throw new Error('Binary chunk length must be a multiple of 8');
	}
	if (!/^[01]+$/.test(binChunk)) {
		throw new Error('Binary string must contain only 0s and 1s');
	}
	const decoder = new TextDecoder();
	const byteCount = binChunk.length / 8;
	const bytes = new Uint8Array(byteCount);
	for (let i = 0, j = 0; i < binChunk.length; i += 8, j++) {
		bytes[j] = parseInt(binChunk.slice(i, i + 8), 2);
	}
	return decoder.decode(bytes);
}