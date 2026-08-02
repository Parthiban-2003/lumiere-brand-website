import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Frame, Heart, Lightbulb, Gift, Camera } from 'lucide-react';

const services = [
    { icon: Frame, title: 'Bespoke Design', desc: 'Custom frames tailored to your exact dimensions and aesthetic.' },
    { icon: Heart, title: 'Wedding Heirlooms', desc: 'Luxury frames for your most cherished day, gilded by hand.' },
    { icon: Lightbulb, title: 'LED Illumination', desc: 'Smart backlit frames that bring your memories to life.' },
    { icon: Camera, title: 'Archival Printing', desc: 'Museum-grade photo printing with 100-year color guarantee.' },
    { icon: Gift, title: 'Curated Gifting', desc: 'Personalized, ready-to-gift frames for every special occasion.' },
];

export default React.memo(function Services() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="services" ref={ref} className="relative py-32 lg:py-44 px-6 lg:px-10 bg-ink overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="relative max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center justify-center gap-3 mb-6">
                        <span className="h-px w-12 bg-gold" />
                        <span className="text-gold text-[11px] tracking-[0.5em] uppercase font-medium">Our Expertise</span>
                        <span className="h-px w-12 bg-gold" />
                    </motion.div>
                    <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} className="font-display text-5xl lg:text-7xl leading-[1.05]">
                        Services <span className="text-gold italic">crafted</span> for you.
                    </motion.h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <motion.div
                                key={s.title}
                                initial={{ opacity: 0, y: 40 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.7, delay: i * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="group relative glass-strong rounded-sm p-10 overflow-hidden cursor-pointer"
                            >
                                {/* Hover Glow */}
                                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gold/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                <div className="relative z-10">
                                    <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center mb-8 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-500">
                                        <Icon className="text-gold" size={22} />
                                    </div>
                                    <h3 className="font-display text-2xl mb-4 text-white">{s.title}</h3>
                                    <p className="text-white/60 leading-relaxed text-sm">{s.desc}</p>
                                    <div className="mt-8 h-px w-0 bg-gold group-hover:w-full transition-all duration-700" />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
});