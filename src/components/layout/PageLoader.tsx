import { useEffect, useState } from "react";

const BRAND = ["Fusion", "Architech"];
const DOTS = 14;

export default function PageLoader() {
    const [phase, setPhase] = useState<"enter" | "hold" | "exit">("enter");
    const [done, setDone] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let raf: number;
        const start = performance.now();
        const duration = 2000;
        const tick = (now: number) => {
            const pct = Math.min(100, ((now - start) / duration) * 100);
            setProgress(pct);
            if (pct < 100) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        const holdTimer = setTimeout(() => setPhase("hold"), 1500);
        const exitTimer = setTimeout(() => setPhase("exit"), 2400);
        const doneTimer = setTimeout(() => setDone(true), 3200);

        return () => {
            cancelAnimationFrame(raf);
            clearTimeout(holdTimer);
            clearTimeout(exitTimer);
            clearTimeout(doneTimer);
        };
    }, []);

    if (done) return null;

    // Build per-character list with global index for stagger
    let ci = 0;
    const wordChars = BRAND.map((word) =>
        word.split("").map((char) => ({ char, idx: ci++ }))
    );
    const totalChars = ci;

    return (
        <div
            className={`page-loader-overlay${phase === "exit" ? " page-loader-overlay--exit" : ""}`}
            aria-hidden="true"
        >
            {/* Ambient floating dots */}
            <div className="page-loader-dots">
                {Array.from({ length: DOTS }).map((_, i) => (
                    <span key={i} className={`page-loader-dot page-loader-dot--${i + 1}`} />
                ))}
            </div>

            {/* Corner brackets */}
            <span className="page-loader-corner page-loader-corner--tl" />
            <span className="page-loader-corner page-loader-corner--tr" />
            <span className="page-loader-corner page-loader-corner--bl" />
            <span className="page-loader-corner page-loader-corner--br" />

            <div className="page-loader-content">
                {/* Animated SVG monogram */}
                <div className="page-loader-icon">
                    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="24" cy="24" r="21" strokeWidth="1.4"
                            className="page-loader-icon-ring" />
                        <path d="M24 6 L42 24 L24 42 L6 24 Z" strokeWidth="1.4"
                            className="page-loader-icon-diamond" />
                        <circle cx="24" cy="24" r="3.5"
                            className="page-loader-icon-center" />
                        <line x1="24" y1="3" x2="24" y2="10" strokeWidth="1.4"
                            className="page-loader-icon-tick" />
                        <line x1="24" y1="38" x2="24" y2="45" strokeWidth="1.4"
                            className="page-loader-icon-tick" />
                        <line x1="3" y1="24" x2="10" y2="24" strokeWidth="1.4"
                            className="page-loader-icon-tick" />
                        <line x1="38" y1="24" x2="45" y2="24" strokeWidth="1.4"
                            className="page-loader-icon-tick" />
                    </svg>
                </div>

                {/* Brand name — letter by letter */}
                <div className="page-loader-words">
                    {wordChars.map((chars, wi) => (
                        <span key={wi} className="page-loader-word-group">
                            {chars.map(({ char, idx }) => (
                                <span
                                    key={idx}
                                    className="page-loader-char"
                                    style={{ animationDelay: `${0.15 + idx * 0.05}s` }}
                                >
                                    {char}
                                </span>
                            ))}
                        </span>
                    ))}
                </div>

                {/* Divider line */}
                <span
                    className="page-loader-divider"
                    style={{ animationDelay: `${0.15 + totalChars * 0.05 + 0.05}s` }}
                />

                {/* Tagline */}
                <p
                    className="page-loader-tagline"
                    style={{ animationDelay: `${0.15 + totalChars * 0.05 + 0.18}s` }}
                >
                    Architecture &amp; Design
                </p>
            </div>

            {/* Bottom progress bar */}
            <div className="page-loader-progress-track">
                <div
                    className="page-loader-progress-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}
