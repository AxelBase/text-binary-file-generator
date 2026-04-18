import { writable } from 'svelte/store';

export const textValue = writable<string>('');
export const binaryValue = writable<string>('');
export const isProcessing = writable<boolean>(false);
export const progress = writable<number>(0);
export const errorMessage = writable<string>('');
export const lastUpdatedFrom = writable<'text' | 'binary' | null>(null);