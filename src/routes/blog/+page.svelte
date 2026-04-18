<script lang="ts">
    import { base } from '$app/paths';
    import { fade, fly } from 'svelte/transition';

    const posts = [
        {
            href: '/blog/posts/post1',
            category: 'Foundations',
            title: 'Understanding Text to Binary Conversion',
            description: 'Learn how plain text characters are transformed into sequences of 0s and 1s using byte-level encoding.'
        },
        {
            href: '/blog/posts/post2',
            category: 'Technical',
            title: 'How UTF-8 Encoding Powers Accurate Binary Output',
            description: 'A detailed look at UTF-8 variable-length encoding and its direct impact on binary string generation.'
        },
        {
            href: '/blog/posts/post3',
            category: 'UX Design',
            title: 'Live Bidirectional Conversion Explained',
            description: 'Discover the mechanics behind real-time updates where typing in one field instantly reflects in the other.'
        },
        {
            href: '/blog/posts/post4',
            category: 'Performance',
            title: 'Handling Massive Inputs Without Freezing',
            description: 'Explore techniques for processing up to 1 billion characters smoothly using chunked data handling.'
        },
        {
            href: '/blog/posts/post5',
            category: 'Architecture',
            title: 'The Role of Web Workers in High-Speed Encoding',
            description: 'Understand how offloading heavy encoding to background threads prevents UI blocking.'
        },
        {
            href: '/blog/posts/post6',
            category: 'Native APIs',
            title: 'Byte-by-Byte Processing with TextEncoder',
            description: 'Deep dive into the browser-native APIs that ensure precise, reversible conversion between formats.'
        },
        {
            href: '/blog/posts/post7',
            category: 'Features',
            title: 'Exporting Data in Multiple Formats',
            description: 'Learn how to generate downloadable files in .txt, .json, and .csv formats directly in the browser.'
        }
    ];
</script>

<svelte:head>
    <title>Blog | Text to Binary Insights</title>
    <meta name="description" content="In-depth articles on text-to-binary conversion, UTF-8 encoding, and high-performance processing." />
</svelte:head>

<div class="container py-5 blog-index" in:fade={{ duration: 400 }}>
    <header class="blog-header text-center mb-5">
        <div class="category-pill mb-3">Technical Resource</div>
        <h1 class="display-4 fw-bold brand-text">Insights & Guides</h1>
        <p class="lead text-muted mx-auto" style="max-width: 650px;">
            Exploring the intersection of character encoding, browser performance, and stateless utility design.
        </p>
    </header>

    <div class="posts-grid">
        {#each posts as post, i}
            <div in:fly={{ y: 20, delay: i * 100, duration: 500 }}>
                <a href="{base}{post.href}" class="card post-card h-100 text-decoration-none">
                    <div class="card-body d-flex flex-column p-4">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="post-category">{post.category}</span>
                            <span class="read-time">5 min read</span>
                        </div>
                        <h2 class="post-title h5 fw-bold mb-3">{post.title}</h2>
                        <p class="post-description flex-grow-1 text-muted small mb-4">{post.description}</p>
                        
                        <div class="mt-auto d-flex align-items-center justify-content-between">
                            <span class="read-link">Read Article</span>
                            <div class="arrow-circle">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                    <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                </a>
            </div>
        {/each}
    </div>
</div>

<style>
    .brand-text {
        color: var(--brand-main);
        letter-spacing: -1.5px;
    }

    .category-pill {
        display: inline-block;
        background: rgba(31, 52, 56, 0.05);
        color: var(--brand-main);
        padding: 6px 16px;
        border-radius: 50px;
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    .posts-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
        gap: 2rem;
    }

    .post-card {
        background: #ffffff;
        border: 1px solid rgba(0,0,0,0.05);
        border-radius: 24px;
        transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        position: relative;
        overflow: hidden;
    }

    .post-card::before {
        content: "";
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 6px;
        background: var(--brand-accent, #3ddec2);
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    .post-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 20px 40px rgba(31, 52, 56, 0.08) !important;
        border-color: transparent;
    }

    .post-card:hover::before {
        opacity: 1;
    }

    .post-category {
        font-size: 0.7rem;
        font-weight: 800;
        color: var(--brand-accent);
        text-transform: uppercase;
    }

    .read-time {
        font-size: 0.7rem;
        color: #bbb;
    }

    .post-title {
        color: var(--brand-main);
        line-height: 1.4;
    }

    .read-link {
        font-size: 0.85rem;
        font-weight: 700;
        color: var(--brand-main);
    }

    .arrow-circle {
        width: 32px;
        height: 32px;
        background: #f8f9fa;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--brand-main);
        transition: all 0.3s ease;
    }

    .post-card:hover .arrow-circle {
        background: var(--brand-main);
        color: white;
        transform: translateX(5px);
    }

    @media (max-width: 768px) {
        .posts-grid {
            grid-template-columns: 1fr;
        }
    }
</style>