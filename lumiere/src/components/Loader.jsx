import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DURATION = 1800;

export default React.memo(function Loader() {
    const [pct, setPct] = useState(0);
    const [done, setDone] = useState(false);

    useEffect(() => {
        const start = performance.now();
        let rafId;
        let timeoutId;

        const tick = (now) => {
            const progress = Math.min(((now - start) / DURATION) * 100, 100);

            setPct((prev) => {
                const next = Math.round(progress);
                return prev === next ? prev : next;
            });

            if (progress < 100) {
                rafId = requestAnimationFrame(tick);
            } else {
                timeoutId = setTimeout(() => setDone(true), 300);
            }
        };

        rafId = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(rafId);
            clearTimeout(timeoutId);
        };
    }, []);

    return (
        <AnimatePresence>
            {!done && (
                <motion.div
                    className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-ink"
                    exit={{ y: "-100%" }}
                    transition={{
                        duration: 1,
                        ease: [0.76, 0, 0.24, 1],
                    }}
                >
                    <motion.div
                        className="relative"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="absolute inset-0 rounded-full bg-gold/20 blur-3xl" />

                        <h1 className="relative font-display text-5xl tracking-widest text-gold-gradient md:text-7xl">
                            WEBTECHKY
                        </h1>
                    </motion.div>

                    <div className="relative mt-10 h-px w-48 overflow-hidden bg-white/10">
                        <motion.div
                            className="absolute inset-y-0 left-0 bg-gold"
                            animate={{ width: `${pct}%` }}
                            transition={{ ease: "linear", duration: 0.05 }}
                        />
                    </div>

                    <div className="mt-4 font-display text-sm tracking-[0.3em] tabular-nums text-gold">
                        {pct.toString().padStart(3, "0")}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
});