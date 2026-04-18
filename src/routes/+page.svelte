<script lang="ts">
    import { base } from '$app/paths';

    import Converter from '$lib/components/Converter.svelte';
    import { fade } from 'svelte/transition';
</script>

<svelte:head>
	<title>Text to Binary File Generator - Convert Text ↔ Binary • Up to 1 Billion Characters</title>
	<meta name="description" content="Fast, private, client-side text to binary converter. Live bidirectional conversion, handles 1 billion characters using Web Workers and chunked processing. Export as TXT, JSON, or CSV. 100% in-browser — no data sent to servers." />
	<meta property="og:title" content="Text to Binary File Generator - Convert Text ↔ Binary • Up to 1 Billion Characters" />
	<meta property="og:description" content="Fast, private, client-side text to binary converter. Live bidirectional conversion, handles 1 billion characters using Web Workers and chunked processing. Export as TXT, JSON, or CSV." />
	<meta property="og:url" content="{base}/" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div in:fade={{ duration: 500 }} class="pb-5">

    <section id="home" class="mb-5">
        <Converter />
    </section>

    <section id="about" class="py-5 my-5">
        <div class="card p-5 text-center">
            <h2 class="fw-bold mb-4 brand-heading">About Text to Binary File Generator</h2>
            <div class="lead text-muted mx-auto" style="max-width: 820px;">
                <p>The Text to Binary File Generator is a powerful, high-performance, fully client-side web utility designed to convert plain text into its exact binary representation and back with exceptional speed and accuracy.</p>
                
                <p>Built for developers, educators, students, and technical users, this tool can comfortably handle massive inputs of up to <strong>1 billion characters</strong>. All processing happens directly in your browser using modern JavaScript techniques, including Web Workers for background execution and intelligent chunked processing to prevent UI freezing.</p>
                
                <p>Unlike traditional online converters that send your data to remote servers, this utility is completely stateless and privacy-first. Your text and binary data never leave your device, ensuring maximum security and confidentiality. The live bidirectional conversion feature allows you to type or paste in either field and see instant, accurate updates in the other — making it an excellent educational and debugging tool.</p>
                
                <p>Key capabilities include UTF-8 byte-level encoding for precise character handling, support for international text, one-click exports in .txt, .json, and .csv formats, and responsive performance even on large datasets. The interface is clean, intuitive, and optimized for both small experiments and industrial-scale text processing.</p>
                
                <p>This tool demonstrates the full potential of modern browser technologies. By combining TextEncoder/TextDecoder APIs with efficient chunking strategies and off-main-thread computation, it delivers professional-grade performance while remaining lightweight and accessible to anyone with a modern web browser.</p>
                
                <p class="mt-4"><strong>Whether you are learning low-level data representation, debugging encoding issues, preparing data for specific protocols, or simply exploring how computers understand text, the Text to Binary File Generator provides a fast, private, and reliable solution.</strong></p>
            </div>
        </div>
    </section>

    <section id="how-to-use" class="py-5 my-5">
        <div class="card p-5">
            <h2 class="fw-bold mb-5 brand-heading text-center">How to Use</h2>
            <div class="row g-4">
                <div class="col-md-4">
                    <div class="p-4 border border-light-subtle rounded-4 bg-light h-100 transition-hover">
                        <div class="step-number mb-3">01</div>
                        <h5 class="fw-bold">Enter Your Data</h5>
                        <p class="small text-muted">Paste any text into the left field or binary string into the right field. The tool supports up to 1 billion characters and automatically detects changes as you type or paste.</p>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="p-4 border border-light-subtle rounded-4 bg-light h-100 transition-hover">
                        <div class="step-number mb-3">02</div>
                        <h5 class="fw-bold">Live Bidirectional Conversion</h5>
                        <p class="small text-muted">Watch real-time conversion happen instantly. Edit text to see binary update, or modify binary (groups of 8 bits) to see readable text appear. Internal sync logic prevents loops while keeping updates responsive.</p>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="p-4 border border-light-subtle rounded-4 bg-light h-100 transition-hover">
                        <div class="step-number mb-3">03</div>
                        <h5 class="fw-bold">Export Results</h5>
                        <p class="small text-muted">Use the download buttons below each field to save your content as .txt, .json, or .csv files. All exports are generated locally using browser Blob technology with no server involvement.</p>
                    </div>
                </div>
            </div>
            
            <div class="mt-5 pt-4 border-top">
                <h5 class="fw-semibold mb-3">Advanced Tips for Best Performance</h5>
                <p class="text-muted small">For very large inputs, the tool automatically splits data into optimized chunks and processes them in background Web Workers. This keeps your browser responsive even when handling hundreds of millions of characters. Progress indicators show conversion status in real time. If you encounter memory warnings on extremely large datasets, consider processing in smaller batches or using a device with more RAM.</p>
            </div>
        </div>
    </section>

    <section id="faq" class="py-5 my-5 mb-5">
        <div class="card p-5">
            <h2 class="fw-bold mb-5 brand-heading text-center">Frequently Asked Questions</h2>
            <div class="accordion accordion-flush" id="faqAccordion">
                
                <div class="accordion-item border-bottom py-2">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed fw-semibold bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                            Is my data private and secure?
                        </button>
                    </h2>
                    <div id="faq1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                        <div class="accordion-body text-muted">
                            Yes. The Text to Binary File Generator is 100% client-side and stateless. All conversion, chunking, and file generation happen locally in your browser. We do not collect, store, or transmit any data. Your text and binary content never leave your device, making it safe even for sensitive information.
                        </div>
                    </div>
                </div>
                
                <div class="accordion-item border-bottom py-2">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed fw-semibold bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                            What is the maximum input size supported?
                        </button>
                    </h2>
                    <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                        <div class="accordion-body text-muted">
                            The tool is engineered to handle up to 1 billion characters. Thanks to Web Workers and intelligent chunked processing (typically 512 KB segments), it maintains excellent performance and keeps the interface responsive. Actual limits depend on your device’s available memory.
                        </div>
                    </div>
                </div>
                
                <div class="accordion-item border-bottom py-2">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed fw-semibold bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
                            How does live bidirectional conversion work?
                        </button>
                    </h2>
                    <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                        <div class="accordion-body text-muted">
                            Changes in the text field instantly update the binary field, and edits in the binary field instantly update the text field. Smart internal flags prevent infinite loops. The system uses debounced input events and background workers so updates feel immediate even with large content.
                        </div>
                    </div>
                </div>
                
                <div class="accordion-item border-bottom py-2">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed fw-semibold bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
                            Which encoding standard is used?
                        </button>
                    </h2>
                    <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                        <div class="accordion-body text-muted">
                            The converter uses standard UTF-8 encoding. This ensures accurate handling of ASCII, international characters, and special symbols. Each character is converted byte-by-byte into its 8-bit binary representation, and the process is fully reversible.
                        </div>
                    </div>
                </div>
                
                <div class="accordion-item border-bottom py-2">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed fw-semibold bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
                            Is the tool completely free?
                        </button>
                    </h2>
                    <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                        <div class="accordion-body text-muted">
                            Yes, the Text to Binary File Generator is completely free to use with no limits or registration required. It is developed as an open educational and productivity utility. You are welcome to use it for personal, educational, or commercial projects.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

</div>

<style>
    /* Professional Section Headers */
    .brand-heading {
        color: var(--brand-main);
        position: relative;
        display: inline-block;
        margin-bottom: 2rem;
    }

    .brand-heading::after {
        content: '';
        position: absolute;
        bottom: -12px;
        left: 50%;
        transform: translateX(-50%);
        width: 60px;
        height: 5px;
        background: var(--brand-accent, #3ddec2);
        border-radius: 10px;
    }

    /* Bubbly Step Indicators */
    .step-number {
        display: inline-block;
        background: var(--brand-main);
        color: white;
        font-weight: 700;
        padding: 5px 15px;
        border-radius: 50px;
        font-size: 0.85rem;
    }

    /* Transition Effects */
    .transition-hover {
        transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
    }

    .transition-hover:hover {
        transform: translateY(-8px);
        box-shadow: 0 10px 25px rgba(0,0,0,0.05);
    }

    /* Accordion Customization */
    .accordion-button:not(.collapsed) {
        color: var(--brand-main);
        background-color: transparent;
    }
</style>