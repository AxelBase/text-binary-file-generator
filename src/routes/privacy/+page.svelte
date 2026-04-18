<script lang="ts">
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Privacy Policy | Text to Binary File Generator</title>
	<meta name="description" content="Our Text to Binary converter is completely private. No data is collected, stored, or transmitted. All processing happens in your browser." />
	<meta property="og:title" content="Privacy Policy | Text to Binary File Generator" />
	<meta property="og:description" content="Our Text to Binary converter is completely private. No data is collected, stored, or transmitted. All processing happens in your browser." />
	<meta property="og:url" content="{base}/privacy" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container py-5 post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Privacy Policy</p>
	</div>

	<article class="prose">
		<h1>Privacy Policy</h1>
		<p class="post-meta">Effective Date: April 18, 2026</p>

		<p>Welcome to the <strong>Text to Binary File Generator</strong>, a fully client-side web utility. This Privacy Policy explains our commitment to protecting your privacy. Because the entire tool runs directly in your browser, <strong>we collect, store, or transmit absolutely no personal data or content</strong>.</p>

		<h2>Information We Do Not Collect</h2>
		<p>We do not collect any information from you. This includes:</p>
		<ul>
			<li><strong>Personal Identifiable Information</strong> such as names, email addresses, or any other details.</li>
			<li><strong>Usage Data</strong> including IP addresses, browser type, device information, or location.</li>
			<li><strong>Content Data</strong> — your text input and generated binary output are processed locally and never leave your device.</li>
			<li><strong>Analytics or Tracking Data</strong> — we do not use cookies, analytics tools, or any tracking technologies.</li>
		</ul>
		<p>All conversion, chunking, and file generation occur <strong>entirely client-side</strong> using your browser’s built-in capabilities. Your data never reaches our servers or any third party.</p>

		<h2>How the Tool Works</h2>
		<p>When you enter text or binary data:</p>
		<ul>
			<li>The conversion happens locally using Web Workers and native browser APIs.</li>
			<li>Large inputs are processed in chunks to maintain performance, all within your browser.</li>
			<li>Downloads of .txt, .json, or .csv files are generated on your device using temporary Blob URLs.</li>
		</ul>
		<p>No information is logged, stored persistently, or sent over the internet. The tool is completely <strong>stateless</strong>.</p>

		<h2>Third-Party Services and CDNs</h2>
		<p>We use Bootstrap via a public CDN for styling. This CDN does not track individual users when serving static files. No other third-party services are integrated. All core functionality operates without external dependencies that could collect data.</p>

		<h2>Data Security</h2>
		<p>Since we do not collect or store any data, the risk from our side is eliminated. However, we recommend using a secure browser and avoiding sensitive information in shared environments. Any data you enter remains under your control at all times.</p>

		<h2>Children’s Privacy</h2>
		<p>This tool is intended for general audiences and is not directed at children under the age of 13. We do not knowingly process data from children.</p>

		<h2>Changes to This Policy</h2>
		<p>We may update this Privacy Policy occasionally. Any changes will be posted on this page with an updated effective date. Continued use of the tool after changes constitutes acceptance of the new policy.</p>

		<h2>Contact</h2>
		<p>If you have questions about this Privacy Policy, feel free to reach out via the GitHub repository associated with this project.</p>

		<p class="italic-note">By using the Text to Binary File Generator, you acknowledge that <strong>no data is collected or transmitted</strong>, ensuring complete privacy for all your conversions.</p>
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