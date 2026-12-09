<script setup lang="ts">
const APP_STORE_URL =
    "https://apps.apple.com/fr/app/nightpass-s%C3%A9curise-ta-soir%C3%A9e/id6786045467";
const PLAY_STORE_URL =
    "https://play.google.com/store/apps/details?id=com.nightpass.mobile";
const PRO_URL = "https://pro.nightpass.fr";

const surfaces = [
    { name: "Mobile app", detail: "iOS & Android" },
    { name: "Web app", detail: "nightpass.fr" },
    { name: "Pro space", detail: "pro.nightpass.fr" },
];

const proFeatures = [
    { icon: "bi-ticket-perforated", label: "Ticketing & guest lists" },
    { icon: "bi-badge-3d", label: "VIP tables in 3D" },
    { icon: "bi-percent", label: "Promo & affiliate codes" },
    { icon: "bi-qr-code-scan", label: "Offline door scan" },
    { icon: "bi-people", label: "Organizer collaborations" },
    { icon: "bi-cash-stack", label: "Stripe Connect payouts" },
];

const stack = [
    "React Native",
    "Next.js",
    "NestJS",
    "GraphQL",
    "PostgreSQL",
    "Redis",
    "Stripe Connect",
    "Three.js",
    "MapLibre",
    "Firebase",
    "Railway",
    "Cloudflare",
];
</script>

<template>
    <section
        id="nightpass"
        class="np-band fade-in-section"
        aria-labelledby="np-title"
    >
        <div class="np-glow" aria-hidden="true"></div>
        <div class="np-grain" aria-hidden="true"></div>

        <div class="np-inner np-head">
            <div class="np-head-text">
                <div class="np-kicker">
                    <img
                        src="/assets/nightpass-logo.png"
                        alt=""
                        class="np-logo"
                        width="28"
                        height="28"
                    />
                    <span>Featured project</span>
                    <span class="np-sep" aria-hidden="true"></span>
                    <span class="np-muted">2024 — now</span>
                </div>

                <h2 id="np-title" class="np-title">NightPass</h2>
                <p class="np-lede">
                    Nightlife ticketing, from the first search
                    <span class="np-accent">to the door scan.</span>
                </p>
                <p class="np-body">
                    Find parties, clubs and bars in your city, book a ticket or a
                    table, get in with a QR code. I design and build the whole
                    platform, end to end.
                </p>

                <div class="np-actions">
                    <a
                        href="https://nightpass.fr"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="np-btn np-btn-primary"
                    >
                        Visit nightpass.fr
                        <v-icon name="bi-arrow-up-right" scale="0.8" />
                    </a>
                    <a
                        :href="APP_STORE_URL"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="np-btn"
                    >
                        <v-icon name="bi-apple" scale="0.9" />
                        App Store
                    </a>
                    <a
                        :href="PLAY_STORE_URL"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="np-btn"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="14"
                            height="14"
                            aria-hidden="true"
                        >
                            <path
                                fill="currentColor"
                                d="M4.6 2.2c-.4.2-.6.7-.6 1.2v17.2c0 .5.2 1 .6 1.2l9.6-9.8-9.6-9.8Zm10.8 11-2.3 2.4-7.4 6.2 11.5-6.6-1.8-2Zm4.6-2.6-3-1.7-2.6 2.6 2.6 2.7 3-1.7c.9-.5.9-1.4 0-1.9ZM5.7 2l7.4 6.2 2.3 2.4 1.8-2.1L5.7 2Z"
                            />
                        </svg>
                        Google Play
                    </a>
                </div>
            </div>

            <ol class="np-surfaces">
                <li v-for="(s, i) in surfaces" :key="s.name">
                    <span class="np-surface-num">0{{ i + 1 }}</span>
                    <span class="np-surface-name">{{ s.name }}</span>
                    <span class="np-surface-detail">{{ s.detail }}</span>
                </li>
            </ol>
        </div>

        <div class="np-inner">
            <figure class="np-shot">
                <picture>
                    <source
                        media="(max-width: 639px)"
                        srcset="/assets/nightpass-showcase-mobile.webp"
                        width="1100"
                        height="1149"
                    />
                    <img
                        src="/assets/nightpass-showcase.webp"
                        alt="NightPass on desktop and mobile: the Bordeaux city page, the home page and an event page"
                        width="2200"
                        height="1398"
                        loading="lazy"
                        decoding="async"
                    />
                </picture>
                <figcaption>Live screens from nightpass.fr</figcaption>
            </figure>

            <div class="np-stack">
                <span class="np-stack-label">Built with</span>
                <ul>
                    <li v-for="tech in stack" :key="tech">{{ tech }}</li>
                </ul>
            </div>
        </div>

        <div class="np-tear" aria-hidden="true"></div>

        <div class="np-inner np-pro">
            <figure class="np-shot np-shot-pro">
                <picture>
                    <source
                        media="(max-width: 639px)"
                        srcset="/assets/nightpass-pro-mobile.webp"
                        width="1100"
                        height="1149"
                    />
                    <img
                        src="/assets/nightpass-pro.webp"
                        alt="The NightPass pro space on desktop and mobile"
                        width="2200"
                        height="1398"
                        loading="lazy"
                        decoding="async"
                    />
                </picture>
            </figure>

            <div class="np-pro-text">
                <div class="np-kicker">
                    <span class="np-pro-tag">PRO</span>
                    <span>For venues & organizers</span>
                </div>
                <h3 class="np-pro-title">A pro space to run the night.</h3>
                <p class="np-body">
                    Clubs, bars and promoters sell tickets and tables, follow
                    every sale and scan guests at the door.
                </p>

                <ul class="np-features">
                    <li v-for="f in proFeatures" :key="f.label">
                        <v-icon :name="f.icon" scale="0.95" />
                        <span>{{ f.label }}</span>
                    </li>
                </ul>

                <div class="np-actions">
                    <a
                        :href="PRO_URL"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="np-btn np-btn-primary"
                    >
                        Open the pro space
                        <v-icon name="bi-arrow-up-right" scale="0.8" />
                    </a>
                    <a
                        :href="`${PRO_URL}/new/venue`"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="np-btn"
                    >
                        List a venue
                    </a>
                    <a
                        :href="`${PRO_URL}/new/organization`"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="np-btn"
                    >
                        Create an organizer space
                    </a>
                </div>

                <p class="np-links">
                    <a
                        :href="`${PRO_URL}/#rates`"
                        target="_blank"
                        rel="noopener noreferrer"
                        >Pricing</a
                    >
                    <span aria-hidden="true">·</span>
                    <a
                        :href="`${PRO_URL}/login`"
                        target="_blank"
                        rel="noopener noreferrer"
                        >Pro login</a
                    >
                </p>
            </div>
        </div>
    </section>
</template>

<style scoped>
.np-band {
    --np-bg: #07060c;
    --np-violet: #7c5cff;
    --np-lilac: #c9bfff;
    --np-line: rgba(255, 255, 255, 0.1);
    --notch: 9px;
    --notch-gap: 26px;

    position: relative;
    overflow: hidden;
    isolation: isolate;
    /* full bleed out of the centered column */
    width: 100vw;
    margin-left: calc(50% - 50vw);
    margin-right: calc(50% - 50vw);
    padding: 5.5rem 1.5rem 5rem;
    background: var(--np-bg);
    color: #fff;
    font-family: "DM Sans", "Inter", sans-serif;

    /* ticket perforations along the top and bottom edges */
    -webkit-mask:
        radial-gradient(
                circle var(--notch) at 50% 0,
                #0000 98%,
                #000
            )
            50% 0 / var(--notch-gap) 51% repeat-x,
        radial-gradient(
                circle var(--notch) at 50% 100%,
                #0000 98%,
                #000
            )
            50% 100% / var(--notch-gap) 51% repeat-x;
    mask:
        radial-gradient(
                circle var(--notch) at 50% 0,
                #0000 98%,
                #000
            )
            50% 0 / var(--notch-gap) 51% repeat-x,
        radial-gradient(
                circle var(--notch) at 50% 100%,
                #0000 98%,
                #000
            )
            50% 100% / var(--notch-gap) 51% repeat-x;
}

.np-glow {
    position: absolute;
    inset: -20% -10%;
    z-index: -2;
    background:
        radial-gradient(
            38% 30% at 18% 12%,
            rgba(124, 92, 255, 0.38),
            transparent 70%
        ),
        radial-gradient(
            40% 34% at 82% 36%,
            rgba(88, 64, 214, 0.32),
            transparent 72%
        ),
        radial-gradient(
            36% 26% at 30% 82%,
            rgba(168, 92, 255, 0.22),
            transparent 70%
        );
    animation: np-drift 22s ease-in-out infinite alternate;
}

.np-grain {
    position: absolute;
    inset: 0;
    z-index: -1;
    opacity: 0.09;
    mix-blend-mode: overlay;
    pointer-events: none;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}

@keyframes np-drift {
    from {
        transform: translate3d(-2%, -1%, 0) scale(1);
    }
    to {
        transform: translate3d(2%, 2%, 0) scale(1.06);
    }
}

.np-inner {
    max-width: 68rem;
    margin: 0 auto;
}

.np-kicker {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.82);
}
.np-logo {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.14);
}
.np-sep {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.35);
}
.np-muted {
    color: rgba(255, 255, 255, 0.5);
}

.np-title {
    margin-top: 1.25rem;
    font-size: clamp(3.25rem, 9vw, 7rem);
    font-weight: 700;
    line-height: 0.92;
    letter-spacing: -0.045em;
}

.np-lede {
    margin-top: 1rem;
    max-width: 34rem;
    font-size: clamp(1.35rem, 2.6vw, 1.85rem);
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.02em;
}
.np-accent {
    background: linear-gradient(92deg, #e6e0ff 0%, #a996ff 55%, #7c5cff 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

.np-body {
    margin-top: 1rem;
    max-width: 34rem;
    font-size: 0.95rem;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.62);
}

.np-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: 1.75rem;
}
.np-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    height: 2.6rem;
    padding: 0 1.1rem;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    font-size: 0.875rem;
    font-weight: 600;
    color: #fff;
    transition:
        transform 0.2s ease,
        border-color 0.2s ease,
        background-color 0.2s ease;
}
.np-btn:hover {
    transform: translateY(-1px);
    border-color: rgba(255, 255, 255, 0.45);
    background: rgba(255, 255, 255, 0.05);
}
.np-btn-primary {
    border-color: transparent;
    color: #120d24;
    background: linear-gradient(100deg, #ffffff 0%, #d9d1ff 55%, #b3a3ff 100%);
    box-shadow: 0 10px 30px -10px rgba(124, 92, 255, 0.8);
}
.np-btn-primary:hover {
    border-color: transparent;
    background: linear-gradient(100deg, #ffffff 0%, #e4ddff 50%, #c2b4ff 100%);
}
.np-btn:focus-visible,
.np-links a:focus-visible {
    outline: 2px solid var(--np-lilac);
    outline-offset: 3px;
}

.np-head {
    display: grid;
    gap: 2.5rem;
    align-items: end;
}
.np-surfaces {
    display: grid;
    border-top: 1px solid var(--np-line);
}
.np-surfaces li {
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: 0.75rem;
    padding: 0.9rem 0;
    border-bottom: 1px solid var(--np-line);
}
.np-surface-num {
    grid-row: span 2;
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: var(--np-lilac);
    padding-top: 0.2rem;
}
.np-surface-name {
    font-size: 0.95rem;
    font-weight: 600;
}
.np-surface-detail {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.5);
}

.np-shot {
    position: relative;
    /* the images keep a transparent margin for the glow around the devices */
    margin: 1.5rem -8% 0;
}
.np-shot img {
    display: block;
    width: 100%;
    height: auto;
}
.np-shot figcaption {
    margin-top: -1%;
    padding-left: 9%;
    font-size: 0.7rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.4);
}

.np-stack {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1rem;
    margin-top: 1.5rem;
}
.np-stack-label {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.45);
}
.np-stack ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
}
.np-stack li {
    padding: 0.2rem 0.65rem;
    border-radius: 999px;
    border: 1px solid var(--np-line);
    background: rgba(255, 255, 255, 0.03);
    font-size: 0.75rem;
    color: rgba(255, 255, 255, 0.72);
}

/* tear line between the ticket and its pro stub */
.np-tear {
    position: relative;
    max-width: 68rem;
    margin: 3.5rem auto;
    border-top: 2px dashed rgba(255, 255, 255, 0.14);
}

.np-pro {
    display: grid;
    gap: 1rem;
    align-items: center;
}
.np-shot-pro {
    margin: -6% -8% -4%;
}
.np-pro-tag {
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
    background: rgba(124, 92, 255, 0.22);
    color: var(--np-lilac);
    letter-spacing: 0.1em;
}
.np-pro-title {
    margin-top: 1rem;
    font-size: clamp(1.75rem, 3.6vw, 2.5rem);
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.035em;
}
.np-features {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
    gap: 0.7rem 1.25rem;
    margin-top: 1.5rem;
}
.np-features li {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 0.875rem;
    color: rgba(255, 255, 255, 0.82);
}
.np-features li :deep(svg) {
    flex-shrink: 0;
    color: var(--np-lilac);
    fill: currentColor;
}
.np-links {
    display: flex;
    gap: 0.6rem;
    margin-top: 1rem;
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.35);
}
.np-links a {
    color: rgba(255, 255, 255, 0.65);
    text-decoration: underline;
    text-decoration-color: rgba(255, 255, 255, 0.25);
    text-underline-offset: 3px;
    transition: color 0.2s ease;
}
.np-links a:hover {
    color: #fff;
}

@media (min-width: 640px) {
    .np-shot {
        margin: -2.5% -6.5% -6%;
    }
    /* sits right under the browser window of the showcase image */
    .np-shot figcaption {
        position: absolute;
        left: 7%;
        bottom: 17.5%;
        margin: 0;
        padding: 0;
    }
    .np-shot-pro {
        margin: -4% -6.5% -6%;
    }
}

@media (min-width: 1024px) {
    .np-band {
        padding: 7rem 2.5rem 6rem;
    }
    .np-head {
        grid-template-columns: 7fr 4fr;
        gap: 4rem;
    }
    .np-pro {
        grid-template-columns: 3fr 2fr;
        gap: 1.5rem;
    }
    .np-shot-pro {
        margin: -8% -2% -10% -20%;
    }
}

@media (prefers-reduced-motion: reduce) {
    .np-glow {
        animation: none;
    }
    .np-btn {
        transition: none;
    }
}
</style>
