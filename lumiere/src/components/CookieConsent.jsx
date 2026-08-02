import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function CookieConsent() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        // Check if user already accepted
        const consent = localStorage.getItem('webtecjhy_cookie_consent');
        if (!consent) {
            // Show after a slight delay for smooth entrance
            const timer = setTimeout(() => setShow(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const accept = () => {
        localStorage.setItem('webtecjhy_cookie_consent', 'true');
        setShow(false);
    };

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-[9999]"
                >
                    <div className="glass-strong rounded-sm p-6 border border-white/10 shadow-2xl relative">
                        <button
                            onClick={() => setShow(false)}
                            className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
                        >
                            <X size={16} />
                        </button>

                        <h3 className="font-display text-lg text-white mb-2 pr-6">We value your privacy</h3>
                        <p className="text-white/60 text-sm leading-relaxed mb-6">
                            We use cookies to enhance your browsing experience and analyze site traffic. By clicking "Accept", you consent to our use of cookies.
                        </p>

                        <div className="flex gap-3">
                            <button
                                onClick={accept}
                                className="flex-1 py-3 rounded-full bg-gold text-ink text-[11px] font-semibold tracking-[0.2em] hover:bg-gold/90 transition-colors"
                            >
                                ACCEPT
                            </button>
                            <button
                                onClick={() => setShow(false)}
                                className="flex-1 py-3 rounded-full border border-white/20 text-white text-[11px] font-semibold tracking-[0.2em] hover:border-gold hover:text-gold transition-all"
                            >
                                DECLINE
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}