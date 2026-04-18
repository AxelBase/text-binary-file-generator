<script lang="ts">
    import { onMount, onDestroy } from 'svelte';
    import { fade, fly, slide } from 'svelte/transition';
    import {
        textValue,
        binaryValue,
        isProcessing,
        progress,
        errorMessage,
        lastUpdatedFrom
    } from '$lib/stores/conversionStore';

    let worker: Worker | null = null;
    let debounceTimer: any = null;

    onMount(() => {
        worker = new Worker(new URL('../workers/converter.worker.ts', import.meta.url), { type: 'module' });

        worker.onmessage = (e: MessageEvent) => {
            const data = e.data;
            if (data.type === 'progress') {
                progress.set(data.progress);
            } 
            else if (data.type === 'result') {
                isProcessing.set(false);
                progress.set(100);
                if (data.source === 'textToBinary' && $lastUpdatedFrom === 'text') {
                    binaryValue.set(data.result);
                } 
                else if (data.source === 'binaryToText' && $lastUpdatedFrom === 'binary') {
                    textValue.set(data.result);
                }
                lastUpdatedFrom.set(null);
            } 
            else if (data.type === 'error') {
                isProcessing.set(false);
                errorMessage.set(data.error);
                lastUpdatedFrom.set(null);
            }
        };
    });

    onDestroy(() => {
        if (worker) worker.terminate();
    });

    function triggerConversion(field: 'text' | 'binary', value: string) {
        if (!worker) return;
        lastUpdatedFrom.set(field);
        isProcessing.set(true);
        errorMessage.set('');

        const msgType = field === 'text' ? 'textToBinary' : 'binaryToText';
        worker.postMessage({ type: msgType, payload: value, id: Date.now() });
    }

    function handleTextInput(e: Event) {
        const target = e.target as HTMLTextAreaElement;
        textValue.set(target.value);
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            triggerConversion('text', target.value);
        }, 50);
    }

    function handleBinaryInput(e: Event) {
        const target = e.target as HTMLTextAreaElement;
        binaryValue.set(target.value);
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            triggerConversion('binary', target.value);
        }, 50);
    }

    function downloadField(field: 'text' | 'binary', format: 'txt' | 'json' | 'csv') {
        const content = field === 'text' ? $textValue : $binaryValue;
        let blobContent = '';
        let mime = '';
        let filename = '';

        if (format === 'txt') {
            blobContent = content;
            mime = 'text/plain';
            filename = `${field}.txt`;
        } else if (format === 'json') {
            blobContent = JSON.stringify({ [field]: content }, null, 2);
            mime = 'application/json';
            filename = `${field}.json`;
        } else if (format === 'csv') {
            const escaped = content.replace(/"/g, '""');
            blobContent = `value\n"${escaped}"`;
            mime = 'text/csv';
            filename = `${field}.csv`;
        }

        const blob = new Blob([blobContent], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    }

    function copyToClipboard(field: 'text' | 'binary') {
        const content = field === 'text' ? $textValue : $binaryValue;
        navigator.clipboard.writeText(content).catch(() => {
            const textarea = document.createElement('textarea');
            textarea.value = content;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
        });
    }

    function clearAll() {
        textValue.set('');
        binaryValue.set('');
        errorMessage.set('');
        progress.set(0);
    }
</script>

<div class="converter-container" in:fade>
    <div class="row mb-5">
        <div class="col text-center">
            <h1 class="display-5 fw-bold brand-text mb-2">Text ↔ Binary</h1>
            <div class="badge-pill mx-auto">High Performance • Web Worker Enabled</div>
        </div>
    </div>

    {#if $errorMessage}
        <div class="alert custom-alert" transition:slide role="alert">
            <div class="d-flex align-items-center">
                <span class="me-2">⚠️</span>
                <span>{$errorMessage}</span>
            </div>
            <!-- svelte-ignore a11y_consider_explicit_label -->
            <button type="button" class="btn-close" on:click={() => errorMessage.set('')}></button>
        </div>
    {/if}

    <div class="row g-4">
        <div class="col-lg-6">
            <div class="card converter-card">
                <div class="card-header-custom">
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="header-label">INPUT TEXT</span>
                        <span class="char-count">{$textValue.length.toLocaleString()} chars</span>
                    </div>
                </div>
                <div class="card-body p-0">
                    <textarea
                        class="custom-textarea"
                        placeholder="Type or paste text here..."
                        value={$textValue}
                        on:input={handleTextInput}
                    ></textarea>
                </div>
                <div class="card-footer-custom">
                    <button class="action-btn copy-btn" on:click={() => copyToClipboard('text')}>
                        Copy Text
                    </button>
                    <div class="download-group">
                        <button class="dl-btn" on:click={() => downloadField('text', 'txt')}>.TXT</button>
                        <button class="dl-btn" on:click={() => downloadField('text', 'json')}>.JSON</button>
                        <button class="dl-btn" on:click={() => downloadField('text', 'csv')}>.CSV</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="col-lg-6">
            <div class="card converter-card">
                <div class="card-header-custom accent">
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="header-label">BINARY OUTPUT</span>
                        <span class="char-count">{$binaryValue.length.toLocaleString()} bits</span>
                    </div>
                </div>
                <div class="card-body p-0">
                    <textarea
                        class="custom-textarea binary-font"
                        placeholder="Binary will appear here..."
                        value={$binaryValue}
                        on:input={handleBinaryInput}
                    ></textarea>
                </div>
                <div class="card-footer-custom">
                    <button class="action-btn copy-btn" on:click={() => copyToClipboard('binary')}>
                        Copy Binary
                    </button>
                    <div class="download-group">
                        <button class="dl-btn" on:click={() => downloadField('binary', 'txt')}>.TXT</button>
                        <button class="dl-btn" on:click={() => downloadField('binary', 'json')}>.JSON</button>
                        <button class="dl-btn" on:click={() => downloadField('binary', 'csv')}>.CSV</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="status-wrapper mt-4">
        <div class="d-flex align-items-center justify-content-between flex-wrap gap-3">
            <div class="status-indicator">
                {#if $isProcessing}
                    <div class="d-flex align-items-center">
                        <div class="spinner-custom me-3"></div>
                        <div class="progress-info">
                            <span class="status-text processing">Processing: <strong>{$progress}%</strong></span>
                            <div class="mini-progress-bg">
                                <div class="mini-progress-bar" style="width: {$progress}%"></div>
                            </div>
                        </div>
                    </div>
                {:else}
                    <div class="ready-status" in:fade>
                        <span class="dot"></span>
                        <span class="status-text">System Ready • Live Sync Active</span>
                    </div>
                {/if}
            </div>

            <button class="clear-btn" on:click={clearAll}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="me-2" viewBox="0 0 16 16">
                    <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                    <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                </svg>
                Clear All
            </button>
        </div>
    </div>
</div>

<style>
    .brand-text {
        color: var(--brand-main);
        letter-spacing: -1px;
    }

    .badge-pill {
        background: var(--brand-main);
        color: white;
        padding: 5px 20px;
        border-radius: 50px;
        font-size: 0.8rem;
        font-weight: 500;
        display: inline-block;
        opacity: 0.9;
    }

    .converter-card {
        overflow: hidden;
        border: 2px solid transparent;
        transition: var(--transition-bubbly);
    }

    .card-header-custom {
        background: #fcfdfd;
        padding: 15px 20px;
        border-bottom: 1px solid #eee;
    }

    .header-label {
        font-weight: 700;
        font-size: 0.85rem;
        color: var(--brand-main);
        letter-spacing: 1px;
    }

    .char-count {
        font-size: 0.75rem;
        color: #888;
        font-family: monospace;
    }

    .custom-textarea {
        width: 100%;
        height: 400px;
        padding: 20px;
        border: none;
        resize: none;
        font-family: 'ui-monospace', 'Cascadia Code', monospace;
        font-size: 0.95rem;
        line-height: 1.6;
        color: #2c3e50;
        background: #fff;
    }

    .custom-textarea:focus {
        outline: none;
        background: #fdfdfd;
    }

    .binary-font {
        background: #fafbfc;
        letter-spacing: 1px;
    }

    .card-footer-custom {
        padding: 15px 20px;
        background: #f8f9fa;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
    }

    /* Bubbly Buttons */
    .action-btn {
        background: var(--brand-main);
        color: white;
        border: none;
        padding: 8px 20px;
        border-radius: 12px;
        font-weight: 600;
        font-size: 0.85rem;
        transition: var(--transition-bubbly);
    }

    .action-btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 5px 15px rgba(31, 52, 56, 0.2);
    }

    .download-group {
        display: flex;
        background: #fff;
        border-radius: 12px;
        padding: 4px;
        border: 1px solid #ddd;
    }

    .dl-btn {
        background: transparent;
        border: none;
        padding: 4px 12px;
        font-size: 0.75rem;
        font-weight: 700;
        color: var(--brand-main);
        border-radius: 8px;
        transition: 0.2s ease;
    }

    .dl-btn:hover {
        background: var(--brand-main);
        color: white;
    }

    /* Status Bar */
    .status-wrapper {
        background: #fff;
        padding: 20px;
        border-radius: 24px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }

    .spinner-custom {
        width: 24px;
        height: 24px;
        border: 3px solid rgba(31, 52, 56, 0.1);
        border-top: 3px solid var(--brand-main);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }

    .status-text {
        font-size: 0.9rem;
        font-weight: 500;
        color: #666;
    }

    .mini-progress-bg {
        width: 150px;
        height: 6px;
        background: #eee;
        border-radius: 10px;
        margin-top: 4px;
        overflow: hidden;
    }

    .mini-progress-bar {
        height: 100%;
        background: var(--brand-accent);
        transition: width 0.3s ease;
    }

    .ready-status {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .dot {
        width: 10px;
        height: 10px;
        background: #27ae60;
        border-radius: 50%;
        box-shadow: 0 0 10px rgba(39, 174, 96, 0.4);
    }

    .clear-btn {
        background: #fff;
        color: #e74c3c;
        border: 2px solid #feeaea;
        padding: 8px 18px;
        border-radius: 14px;
        font-weight: 600;
        transition: var(--transition-bubbly);
    }

    .clear-btn:hover {
        background: #e74c3c;
        color: white;
        transform: scale(1.05);
    }

    .custom-alert {
        background: #fff5f5;
        border: none;
        border-left: 5px solid #e74c3c;
        border-radius: 15px;
        color: #c0392b;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 25px;
        margin-bottom: 30px;
        box-shadow: 0 5px 15px rgba(231, 76, 60, 0.05);
    }
</style>