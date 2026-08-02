import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function RoomPreviewModal({ isOpen, onClose, config, imageUrl }) {
    if (!isOpen) return null;

    // Simple logic to change border color for the room preview
    const borderColors = {
        '24K Gold': '#D4AF37',
        'Matte Black': '#1a1a1a',
        'Natural Walnut': '#5C4033',
        'Brushed Silver': '#C0C0C0',
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[9999] bg-ink/95 backdrop-blur-xl flex items-center justify-center p-6"
                onClick={onClose}
            >
                <button className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-gold z-10">
                    <X size={24} />
                </button>

                <div className="relative w-full max-w-5xl aspect-video rounded-sm overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
                    {/* Luxury Room Background */}
                    <img
                        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80"
                        alt="Luxury Living Room"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20" />

                    {/* The Frame on the Wall */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    >
                        <div
                            className="border-[8px] shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                            style={{ borderColor: borderColors[config.finish] || '#D4AF37' }}
                        >
                            <img src={imageUrl} alt="Your Frame" className="max-w-[300px] max-h-[400px] object-cover" />
                        </div>
                    </motion.div>

                    <div className="absolute bottom-8 left-8 glass-strong px-6 py-4 rounded-full">
                        <p className="text-xs tracking-[0.2em] text-white/80">PREVIEWING: <span className="text-gold font-semibold">{config.finish}</span> in Modern Living Room</p>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}