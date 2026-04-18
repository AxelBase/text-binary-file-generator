import {
	TEXT_CHUNK_SIZE,
	BINARY_CHUNK_SIZE,
	textChunkToBinary,
	binaryChunkToText
} from '$lib/utils/conversion.js';

self.onmessage = (e: MessageEvent) => {
	const { type, payload, id } = e.data as {
		type: 'textToBinary' | 'binaryToText';
		payload: string;
		id: number;
	};

	try {
		if (type === 'textToBinary') {
			const text = payload;
			let result = '';
			const total = text.length;

			for (let i = 0; i < total; i += TEXT_CHUNK_SIZE) {
				const chunk = text.slice(i, i + TEXT_CHUNK_SIZE);
				const binChunk = textChunkToBinary(chunk);
				result += binChunk;

				// Progressive progress (non-blocking)
				const progress = Math.min(Math.round(((i + chunk.length) / total) * 100), 100);
				self.postMessage({ type: 'progress', progress, id });
			}

			self.postMessage({ type: 'result', result, source: 'textToBinary', id });
		} 
		else if (type === 'binaryToText') {
			const binary = payload;
			let result = '';
			const total = binary.length;

			for (let i = 0; i < total; i += BINARY_CHUNK_SIZE) {
				const chunkEnd = Math.min(i + BINARY_CHUNK_SIZE, total);
				const binChunk = binary.slice(i, chunkEnd);
				const textChunk = binaryChunkToText(binChunk);
				result += textChunk;

				const progress = Math.min(Math.round(((i + binChunk.length) / total) * 100), 100);
				self.postMessage({ type: 'progress', progress, id });
			}

			self.postMessage({ type: 'result', result, source: 'binaryToText', id });
		}
	} catch (err: any) {
		self.postMessage({
			type: 'error',
			error: err.message || 'Conversion failed',
			id
		});
	}
};