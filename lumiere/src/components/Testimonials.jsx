import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
    { name: 'Ananya Sharma', role: 'Bride, Mumbai', img: 'https://i.pravatar.cc/120?img=47', text: 'Our wedding frame is breathtaking — the gold detailing is museum quality. Guests always ask where we got it.' },
    { name: 'Rahul Verma', role: 'Photographer', img: 'https://i.pravatar.cc/120?img=12', text: 'I recommend Aurevia to every client. The craftsmanship is unmatched and the LED frames are stunning.' },
    { name: 'Priya Nair', role: 'Interior Designer', img: 'https://i.pravatar.cc/120?img=32', text: 'Finally a frame brand that understands luxury interiors. The finish, the weight, the glass — pure perfection.' },
];

export default React.memo(function Testimonials() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });
    const [i, setI] = useState(0);
    const next = () => setI((v) => (v + 1) % reviews.length);
    const prev = () => setI((v) => (v - 1 + reviews.length) % reviews.length);

    return (
        <section ref={ref} className="relative py-32 lg:py-44 px-6 lg:px-10 bg-ink overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="relative max-w-4xl mx-auto text-center">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center justify-center gap-3 mb-6">
                    <span className="h-px w-12 bg-gold" />
                    <span className="text-gold text-[11px] tracking-[0.5em] uppercase font-medium">Testimonials</span>
                    <span className="h-px w-12 bg-gold" />
                </motion.div>
                <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} className="font-display text-5xl lg:text-7xl leading-[1.05] mb-16">
                    Words from our <span className="text-gold italic">family</span>.
                </motion.h2>

                <div className="relative min-h-[300px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.5 }}
                            className="glass-strong rounded-sm p-10 lg:p-14"
                        >
                            <Quote className="text-gold mx-auto mb-6" size={32} />
                            <p className="font-display text-xl lg:text-2xl leading-relaxed text-white/90 max-w-3xl mx-auto mb-8">
                                "{reviews[i].text}"
                            </p>
                            <div className="flex items-center justify-center gap-4 mb-4">
                                <img src={reviews[i].img} alt={reviews[i].name} className="w-14 h-14 rounded-full object-cover border border-gold/40" />
                                <div className="text-left">
                                    <div className="font-medium text-white">{reviews[i].name}</div>
                                    <div className="text-xs text-white/50 tracking-wider">{reviews[i].role.toUpperCase()}</div>
                                </div>
                            </div>
                            <div className="flex justify-center gap-1">
                                {[...Array(5)].map((_, k) => <Star key={k} size={14} className="text-gold fill-gold" />)}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="mt-10 flex items-center justify-center gap-6">
                    <button onClick={prev} className="w-12 h-12 rounded-full glass flex items-center justify-center hover:border-gold border border-white/10 transition-colors text-white hover:text-gold">
                        <ChevronLeft size={18} />
                    </button>
                    <div className="flex gap-2">
                        {reviews.map((_, k) => (
                            <button key={k} onClick={() => setI(k)} className={`h-1 rounded-full transition-all duration-300 ${k === i ? 'w-8 bg-gold' : 'w-2 bg-white/20'}`} />
                        ))}
                    </div>
                    <button onClick={next} className="w-12 h-12 rounded-full glass flex items-center justify-center hover:border-gold border border-white/10 transition-colors text-white hover:text-gold">
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>
        </section>
    );
});