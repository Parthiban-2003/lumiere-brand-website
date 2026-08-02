import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function ConciergeButton() {
    const phoneNumber = "919999999999"; // Replace with your number
    const message = encodeURIComponent("Hi Aurevia Concierge, I am interested in framing a photo. Can I share my image for a free digital mockup?");

    return (
        <motion.a
            href={`https://wa.me/${phoneNumber}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.05 }}
            className="fixed bottom-6 right-6 z-40 flex items-center gap-3 px-5 py-3 rounded-full glass-strong border border-gold/30 shadow-2xl group"
        >
            <div className="relative">
                <MessageCircle size={18} className="text-gold" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-ink animate-pulse" />
            </div>
            <div className="hidden sm:block">
                <div className="text-[9px] text-white/50 tracking-[0.2em] uppercase">Speak to a</div>
                <div className="text-xs font-semibold text-white tracking-wider group-hover:text-gold transition-colors">Design Concierge</div>
            </div>
        </motion.a>
    );
}