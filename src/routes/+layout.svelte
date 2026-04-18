<script lang="ts">
    import "../app.css";
    import { base } from '$app/paths';
    import { fly } from 'svelte/transition';
    
    const currentYear = new Date().getFullYear();
    let isDropdownOpen = false;
    
    function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
    function closeDropdown() { isDropdownOpen = false; }
    
    function clickOutside(node: HTMLElement) {
        const handleClick = (event: MouseEvent) => {
            if (node && !node.contains(event.target as Node)) {
                node.dispatchEvent(new CustomEvent('click_outside'));
            }
        };
        document.addEventListener('click', handleClick, true);
        return {
            destroy() { document.removeEventListener('click', handleClick, true); }
        };
    }
</script>

<header class="custom-navbar sticky-top shadow-sm">
    <nav class="container d-flex justify-content-between align-items-center py-2">
        <div class="d-flex align-items-center gap-4">
            <a href="{base}/" class="d-flex align-items-center text-decoration-none">
                <img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 40px;" class="me-3" />
                <span class="brand-name">AxelBase</span>
            </a>

            <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
                <button 
                    class="bmac-button d-flex align-items-center gap-2 border-0 px-4 py-2 rounded-pill shadow-sm"
                    on:click={toggleDropdown}
                    aria-label="Support options"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
                    </svg>
                    <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
                    <span class="d-sm-none fw-semibold">Coffee</span>
                </button>

                {#if isDropdownOpen}
                    <div class="bmac-dropdown mt-2" transition:fly={{ y: -10, duration: 250 }}>
                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
                            <span class="amount">$3</span> One Coffee
                        </a>
                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
                            <span class="amount">$5</span> Two Coffees
                        </a>
                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
                            <span class="amount">$10</span> Three Coffees
                        </a>

                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
                            Custom Amount
                        </a>

                        <a 
                            href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee" 
                            on:click={closeDropdown} 
                            class="custom-amount crypto-btn"
                        >
                            Buy via Crypto (Bitcoin)
                        </a>
                    </div>
                {/if}
            </div>
        </div>

        <ul class="d-none d-lg-flex align-items-center gap-5 m-0 list-unstyled">
            <li><a class="nav-link-custom" href="{base}/">Home</a></li>
            <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
            <li><a class="nav-link-custom" href="{base}/#how-to-use">How to Use</a></li>
            <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
            <li><a class="nav-link-custom blog-highlight" href="{base}/blog">Blog</a></li>
        </ul>
    </nav>
</header>

<main class="container py-5">
    <slot />
</main>

<footer class="py-4 border-top mt-5 custom-footer">
    <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center text-muted small">
        <p class="m-0 text-white-50">© {currentYear} AxelBase Text to Binary File Generator</p>
        <div class="d-flex gap-4 mt-3 mt-md-0">
            <a href="{base}/privacy" class="footer-link">Privacy Policy</a>
            <a href="{base}/terms" class="footer-link">Terms & Conditions</a>
        </div>
    </div>
</footer>

<style>
    /* Bubbly Header Container */
    .custom-navbar {
        background: rgba(255, 255, 255, 0.85);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.3);
        margin: 10px 15px;
        border-radius: 100px;
        top: 10px;
        z-index: 1000;
    }

    .brand-name {
        color: var(--brand-main);
        font-weight: 700;
        font-size: 1.7rem;
        letter-spacing: -0.5px;
        font-family: 'Poppins', sans-serif;
    }

    .nav-link-custom {
        color: #444;
        font-weight: 600;
        font-size: 0.95rem;
        text-decoration: none;
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        padding: 8px 16px;
        border-radius: 50px;
    }

    .nav-link-custom:hover {
        color: var(--brand-main);
        background: rgba(0, 0, 0, 0.04);
        transform: translateY(-2px);
    }

    .blog-highlight {
        background: var(--brand-main);
        color: white !important;
        padding: 8px 22px;
        border-radius: 50px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    }

    .blog-highlight:hover {
        transform: translateY(-2px) scale(1.03);
    }

    /* Support Button & Dropdown */
    .bmac-button {
        background: #FFDD00;
        color: #000;
        font-size: 0.95rem;
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        border-radius: 50px !important;
    }

    .bmac-button:hover {
        transform: translateY(-2px) scale(1.05);
        box-shadow: 0 8px 20px rgba(255, 221, 0, 0.4);
    }

    .bmac-dropdown {
        position: absolute;
        top: 110%;
        left: 50%;
        transform: translateX(-50%);
        width: 260px;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 24px;
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
        overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.5);
        z-index: 2000;
    }

    .bmac-dropdown a {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 22px;
        color: #333;
        text-decoration: none;
        font-size: 0.98rem;
        transition: all 0.2s ease;
    }

    .bmac-dropdown a:hover {
        background: rgba(0, 0, 0, 0.03);
        color: var(--brand-main);
        padding-left: 28px;
    }

    .bmac-dropdown .amount {
        font-weight: 700;
        color: var(--brand-main);
        font-size: 1.1rem;
    }

    .bmac-dropdown .custom-amount {
        font-weight: 600;
        color: var(--brand-main);
        border-top: 1px solid rgba(0,0,0,0.05);
        justify-content: center !important;
    }

    .crypto-btn {
        background: #fff9e6;
        font-size: 0.85rem !important;
    }

    /* Bubbly Footer Styling */
    .custom-footer {
        background: var(--brand-main);
        border-top: none !important;
        margin: 40px 15px 15px 15px;
        border-radius: 40px; /* Bubbly rounded corners */
        box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.05);
        position: relative;
        overflow: hidden;
    }

    /* Subtle background accent for the footer bubble */
    .custom-footer::after {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        width: 150px;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05));
        pointer-events: none;
    }

    .footer-link {
        color: rgba(255, 255, 255, 0.75);
        text-decoration: none;
        font-size: 0.85rem;
        font-weight: 500;
        padding: 5px 12px;
        border-radius: 20px;
        transition: all 0.2s ease;
    }

    .footer-link:hover {
        color: var(--brand-accent);
        background: rgba(255, 255, 255, 0.1);
        transform: translateY(-1px);
    }
</style>