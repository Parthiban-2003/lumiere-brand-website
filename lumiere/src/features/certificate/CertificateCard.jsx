import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award } from 'lucide-react';

export default function CertificateCard({ productName }) {
    // Generate a random serial number for realism
    const serialNumber = `AUR-${Math.floor(10000 + Math.random() * 90000)}`;
    const verifiedBy = "webtecjhy";

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mt-20 p-8 lg:p-12 rounded-sm border border-gold/20 bg-[#0a0a0a] overflow-hidden"
            style={{
                backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.03) 0%, transparent 70%)'
            }}
        >
            {/* Corner Ornaments */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t border-l border-gold/40" />
            <div className="absolute top-4 right-4 w-12 h-12 border-t border-r border-gold/40" />
            <div className="absolute bottom-4 left-4 w-12 h-12 border-b border-l border-gold/40" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-gold/40" />

            <div className="text-center max-w-2xl mx-auto">
                <div className="flex items-center justify-center gap-3 mb-6">
                    <Award size={20} className="text-gold" />
                    <span className="text-[11px] tracking-[0.4em] text-gold uppercase">Certificate of Authenticity</span>
                    <Award size={20} className="text-gold" />
                </div>

                <h3 className="font-display text-2xl lg:text-3xl text-white mb-4">
                    This certifies that <span className="text-gold italic">"{productName}"</span>
                </h3>
                <p className="text-white/60 leading-relaxed text-sm lg:text-base mb-8">
                    is a genuine, handcrafted masterpiece created by the master artisans of Aurevia.
                    Crafted from sustainably sourced solid hardwood and finished with museum-grade materials,
                    this piece is designed to preserve your memories for generations to come.
                </p>

                <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
                    <div>
                        <div className="text-[10px] tracking-[0.3em] text-white/40 mb-2">SERIAL NUMBER</div>
                        <div className="font-display text-xl text-gold tracking-wider">{serialNumber}</div>
                    </div>
                    <div>
                        <div className="text-[10px] tracking-[0.3em] text-white/40 mb-2">VERIFIED BY</div>
                        <div className="font-display text-xl text-white italic">{verifiedBy}</div>
                        <div className="text-[10px] text-white/40 tracking-wider mt-1">MASTER ARTISAN</div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}