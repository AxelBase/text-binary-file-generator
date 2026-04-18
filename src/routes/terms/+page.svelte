<script lang="ts">
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Terms and Conditions | Text to Binary File Generator</title>
	<meta name="description" content="Terms of use for the Text to Binary File Generator — a free, client-side web utility for converting text to binary and vice versa." />
	<meta property="og:title" content="Terms and Conditions | Text to Binary File Generator" />
	<meta property="og:description" content="Terms of use for the Text to Binary File Generator — a free, client-side web utility for converting text to binary and vice versa." />
	<meta property="og:url" content="{base}/terms" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container py-5 post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Terms and Conditions</p>
	</div>

	<article class="prose">
		<h1>Terms and Conditions</h1>
		<p class="post-meta">Effective Date: April 18, 2026</p>

		<p>Welcome to the <strong>Text to Binary File Generator</strong>. These Terms and Conditions govern your use of this free, open web utility. By accessing or using the tool, you agree to be bound by these terms.</p>

		<h2>1. Description of Service</h2>
		<p>The Text to Binary File Generator is a <strong>client-side only</strong> web application that converts plain text to binary representation and vice versa. All processing occurs locally in your browser using Web Workers and native JavaScript APIs. The tool supports live bidirectional conversion and allows exporting results in .txt, .json, and .csv formats.</p>

		<h2>2. No Data Collection</h2>
		<p>This tool is designed with privacy in mind. <strong>No data is collected, stored, or transmitted</strong> to any server. Your text input, binary output, and downloaded files remain entirely on your device. We have no access to any content you process.</p>

		<h2>3. Acceptable Use</h2>
		<p>You may use the tool for any lawful purpose. You agree not to:</p>
		<ul>
			<li>Use the tool to process illegal content.</li>
			<li>Attempt to overload or disrupt the functionality of the web page.</li>
			<li>Reverse engineer or modify the tool beyond normal browser use.</li>
		</ul>

		<h2>4. Limitations and Disclaimers</h2>
		<p>The tool is provided <strong>as is</strong> without any warranties. While we strive for accuracy and high performance, we do not guarantee that the conversion will be error-free for every possible input, especially with extremely large datasets or unusual character encodings.</p>
		<p>Browser memory limits may affect performance when processing inputs approaching one billion characters. Results should always be verified when critical accuracy is required.</p>

		<h2>5. Intellectual Property</h2>
		<p>The design and implementation of this utility are protected by copyright. You may use the tool freely for personal and commercial purposes, but you may not claim ownership of the underlying code or redistribute it as your own product without proper attribution.</p>

		<h2>6. Limitation of Liability</h2>
		<p>In no event shall we be liable for any indirect, incidental, or consequential damages arising from your use of the tool. This includes any loss of data or inaccuracies in conversion results.</p>

		<h2>7. Changes to Terms</h2>
		<p>We reserve the right to update these Terms and Conditions at any time. Continued use of the tool after changes are posted constitutes acceptance of the updated terms.</p>

		<h2>8. Governing Law</h2>
		<p>These terms are governed by the laws of the jurisdiction in which you reside, to the extent applicable.</p>

		<p class="italic-note">Thank you for using the <strong>Text to Binary File Generator</strong>. Your privacy and trust are important to us. All operations remain fully under your control.</p>
	</article>
</div>

<style>
	.post-layout { max-width: 800px; padding-top: 2rem; padding-bottom: 4rem; }
	/* Improved Breadcrumbs */
	.breadcrumbs {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 2rem;
		font-size: 0.95rem;
		color: #6c757d;
		padding: 0.75rem 1.25rem;
		background-color: #f8f9fa;
		border-radius: 8px;
		border: 1px solid #e9ecef;
	}

	.breadcrumbs a {
		color: #0d6efd;
		text-decoration: none;
		font-weight: 500;
		transition: color 0.2s ease;
	}

	.breadcrumbs a:hover {
		color: #0b5ed7;
		text-decoration: underline;
	}

	.breadcrumbs span {
		color: #adb5bd;
		font-weight: 400;
	}

	.breadcrumbs p {
		margin: 0;
		color: #495057;
		font-weight: 600;
	}
	.prose { line-height: 1.8; }
	.prose .post-meta { color: #6c757d; font-size: 0.9rem; margin-bottom: 2rem; border-bottom: 1px solid #dee2e6; padding-bottom: 1rem; }
	.prose h1, .prose h2 { color: #212529; }
	.prose h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }
	.prose h2 { margin-top: 2.5rem; border-bottom: 1px solid #dee2e6; padding-bottom: 0.5rem; }
	.prose p { color: #212529; }
	.prose ul { padding-left: 1.5rem; }
	.prose .italic-note { font-style: italic; color: #6c757d; text-align: center; margin-top: 3rem; }
</style>