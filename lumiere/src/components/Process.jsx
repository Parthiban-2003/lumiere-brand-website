import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Upload, Palette, Hammer, ShieldCheck, Truck } from 'lucide-react';

const steps = [
    { icon: Upload, title: 'Share Your Photo', desc: 'Send us your cherished memory in any format.' },
    { icon: Palette, title: 'Select Design', desc: 'Choose from our curated collection or customise.' },
    { icon: Hammer, title: 'Hand Crafting', desc: 'Carved, assembled, and finished by master artisans.' },
    { icon: ShieldCheck, title: 'Quality Check', desc: 'Every frame passes a rigorous 12-point inspection.' },
    { icon: Truck, title: 'Safe Delivery', desc: 'Insured, white-glove delivery to your doorstep.' },
];

export default React.memo(function Process() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start 0.6', 'end 0.8'] });
    const lineH = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    const titleRef = useRef(null);
    const inView = useInView(titleRef, { once: true, margin: '-80px' });

    return (
        <section ref={containerRef} className="relative py-32 lg:py-44 px-6 lg:px-10 bg-ink">
            <div className="max-w-4xl mx-auto">
                <div ref={titleRef} className="text-center mb-24">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center justify-center gap-3 mb-6">
                        <span className="h-px w-12 bg-gold" />
                        <span className="text-gold text-[11px] tracking-[0.5em] uppercase font-medium">The Process</span>
                        <span className="h-px w-12 bg-gold" />
                    </motion.div>
                    <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} className="font-display text-5xl lg:text-7xl leading-[1.05]">
                        From memory to <span className="text-gold italic">masterpiece</span>.
                    </motion.h2>
                </div>

                <div className="relative">
                    {/* Background Line */}
                    <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />
                    {/* Animated Gold Line */}
                    <motion.div style={{ height: lineH }} className="absolute left-8 lg:left-1/2 top-0 w-px bg-gradient-to-b from-gold via-gold-soft to-gold -translate-x-1/2" />

                    {steps.map((s, i) => {
                        const Icon = s.icon;
                        const isLeft = i % 2 === 0;
                        return (
                            <motion.div
                                key={s.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-100px' }}
                                transition={{ duration: 0.7 }}
                                className={`relative flex items-center mb-16 last:mb-0 ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                            >
                                {/* Dot */}
                                <div className="absolute left-8 lg:left-1/2 top-6 -translate-x-1/2 z-10">
                                    <div className="w-12 h-12 rounded-full bg-ink border border-gold flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                                        <Icon className="text-gold" size={18} />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className={`pl-24 lg:pl-0 lg:w-1/2 ${isLeft ? 'lg:pr-20 lg:text-right' : 'lg:pl-20'}`}>
                                    <div className="text-gold text-[10px] tracking-[0.4em] mb-2">STEP 0{i + 1}</div>
                                    <h3 className="font-display text-2xl lg:text-3xl mb-3 text-white">{s.title}</h3>
                                    <p className="text-white/60 leading-relaxed">{s.desc}</p>
                                </div>
                                <div className="hidden lg:block lg:w-1/2" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
});