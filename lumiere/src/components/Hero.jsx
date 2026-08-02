import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';

export default React.memo(function Hero() {
    const { scrollY } = useScroll();

    const bgY = useTransform(scrollY, [0, 1000], [0, 200]);
    const bgScale = useTransform(scrollY, [0, 1000], [1, 1.15]);
    const contentOpacity = useTransform(scrollY, [0, 600], [1, 0]);
    const contentY = useTransform(scrollY, [0, 600], [0, 80]);

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const currentYear = new Date().getFullYear();

    return (
        <section id="home" className="relative min-h-screen overflow-hidden flex flex-col justify-center">            <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 z-0">
            <img
                src="https://images.unsplash.com/photo-1551516594-56cb78394645?w=1920&q=80&auto=format&fit=crop"
                alt="Luxury framed photo gallery wall"
                className="w-full h-[120%] object-cover"
            />
            {/* Dark Overlay Gradients */}
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/40" />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(212,175,55,0.08),transparent_60%)]" />
        </motion.div>

            {/* Main Content */}
            <motion.div
                style={{ opacity: contentOpacity, y: contentY }}
                className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-32 pb-12"
            >
                {/* Tagline */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.0, duration: 0.8 }}
                    className="mb-8"
                >
                    <span className="text-gold text-[11px] tracking-[0.5em] uppercase font-medium">
                        Handcrafted Since {currentYear}
                    </span>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.3, duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
                    className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl leading-[0.95] max-w-4xl mb-8"
                >
                    <span className="block text-white">Every Memory</span>
                    <span className="block text-white">Deserves A</span>
                    <span className="block text-gold italic">Beautiful Frame</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.8, duration: 0.8 }}
                    className="text-lg sm:text-xl text-white/70 max-w-xl leading-relaxed mb-12"
                >
                    Premium handcrafted photo frames designed to preserve your special moments — shaped, finished and gilded by hand in our atelier.
                </motion.p>

                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.0, duration: 0.8 }}
                    className="flex flex-wrap gap-5"
                >
                    <button
                        onClick={() => scrollTo('products')}
                        className="px-10 py-4 rounded-full bg-gold text-ink text-[13px] font-semibold tracking-[0.25em] inline-flex items-center gap-3 hover:bg-gold/90 transition-all duration-300 group"
                    >
                        Explore Collection <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                        onClick={() => scrollTo('contact')}
                        className="px-10 py-4 rounded-full border border-white/20 text-white text-[13px] font-semibold tracking-[0.25em] inline-flex items-center gap-3 hover:border-gold hover:text-gold transition-all duration-300"
                    >
                        <Phone size={16} /> Contact Us
                    </button>
                </motion.div>

                {/* Stats Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.4, duration: 0.8 }}
                    className="mt-10 lg:mt-14 border-t border-white/10 pt-6"
                >
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
                        {[
                            { value: '16+', label: 'Years crafting' },
                            { value: '12k+', label: 'Frames delivered' },
                            { value: '100%', label: 'Solid hardwood' },
                            { value: '4.9', suffix: '★', label: 'Client rating' },
                        ].map((stat, i) => (
                            <div key={i}>
                                <div className="font-display text-2xl lg:text-3xl text-gold mb-1">
                                    {stat.value}{stat.suffix}
                                </div>
                                <div className="text-[10px] lg:text-xs text-white/50 tracking-[0.2em] uppercase">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.8 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/30 z-20"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-px h-16 bg-gradient-to-b from-gold to-transparent"
                />
            </motion.div>
        </section>
    );
});