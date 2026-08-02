import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Gem, Leaf, Sun, ArrowRight } from 'lucide-react';

const anatomyFeatures = [
    {
        icon: Sun,
        title: 'Museum-Grade UV Glass',
        desc: 'Blocks 99% of harmful UV rays. Your photographs will never fade, even in direct sunlight, for over 100 years.'
    },
    {
        icon: ShieldCheck,
        title: 'Acid-Free Archival Matting',
        desc: 'Standard cardboard turns photos yellow over time. We use 100% cotton-rag, pH-neutral mats to preserve original colors.'
    },
    {
        icon: Gem,
        title: 'Solid Seasoned Hardwood',
        desc: 'No MDF, no plastic. We carve only from 50-year-old reclaimed Teak and Walnut, ensuring zero warping and termite resistance.'
    },
    {
        icon: Leaf,
        title: '24K Gold Leaf & Hand Polish',
        desc: 'Our signature finish. Real 24-karat gold leaf is applied by hand and burnished to a flawless, mirror-like shine.'
    },
];

export default function About() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });
    const founderRef = useRef(null);
    const founderInView = useInView(founderRef, { once: true, margin: '-100px' });
    const anatomyRef = useRef(null);
    const anatomyInView = useInView(anatomyRef, { once: true, margin: '-100px' });

    const currentYear = new Date().getFullYear();
    const name = "Webtechky";
    const title = "Founder & Master Artisan";

    return (
        <div className="pt-32 pb-20 px-6 lg:px-10 min-h-screen bg-ink overflow-hidden">
            <div className="max-w-7xl mx-auto">

                {/* 1. PAGE HERO */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-32 max-w-3xl mx-auto"
                >
                    <span className="text-gold text-[11px] tracking-[0.5em] uppercase font-medium">Our Legacy</span>
                    <h1 className="font-display text-5xl lg:text-7xl leading-[1.05] mt-6 mb-8">
                        Framing legacies, <br /><span className="text-gold italic">not just photographs.</span>
                    </h1>
                    <p className="text-white/60 text-lg leading-relaxed">
                        Since {currentYear}, Aurevia has been the silent guardian of India's most cherished memories. We don't just build frames; we engineer heirlooms.
                    </p>
                </motion.div>

                {/* 2. THE FOUNDER'S LETTER (Personal Touch) */}
                <div ref={founderRef} className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-40">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={founderInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 1 }}
                        className="relative aspect-[4/5] overflow-hidden rounded-sm"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1000&q=80"
                            alt="Founder of Aurevia"
                            className="w-full h-full object-cover grayscale contrast-125"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                        <div className="absolute bottom-8 left-8">
                            <div className="font-display text-2xl text-white">{name}</div>
                            <div className="text-gold text-xs tracking-[0.3em] uppercase mt-1">{title}</div>
                        </div>
                    </motion.div>

                    <div>
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={founderInView ? { opacity: 1, y: 0 } : {}} className="mb-6">
                            <span className="text-gold text-[11px] tracking-[0.5em] uppercase font-medium">A Letter from the Founder</span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            animate={founderInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.1 }}
                            className="font-display text-3xl lg:text-4xl leading-[1.2] mb-8 text-white/90"
                        >
                            "I started Aurevia in a small 200 sq ft workshop with one rule: <span className="text-gold italic">I would never frame a memory in cheap plastic.</span>"
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={founderInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2 }}
                            className="text-white/60 leading-relaxed text-lg mb-6"
                        >
                            Today, we are a team of 40 master artisans. But the rule remains the same. When you hand us your wedding photo or your child's first portrait, you aren't just giving us an image. You are giving us a piece of your soul.
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={founderInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 }}
                            className="text-white/60 leading-relaxed text-lg mb-10"
                        >
                            We honor that trust by using only museum-grade materials, hand-carving every inch, and ensuring that 100 years from now, your great-grandchildren will look at your Aurevia frame and feel exactly what you felt today.
                        </motion.p>

                        {/* Signature */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={founderInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.5 }}
                            className="font-display text-4xl text-gold italic mb-2"
                        >
                            {name}
                        </motion.div>
                    </div>
                </div>

                {/* 3. ANATOMY OF A FRAME (Justifying the Price) */}
                <div ref={anatomyRef} className="relative mb-40">
                    {/* Background Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

                    <div className="relative text-center mb-20">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={anatomyInView ? { opacity: 1, y: 0 } : {}}
                            className="text-gold text-[11px] tracking-[0.5em] uppercase font-medium"
                        >
                            The Aurevia Difference
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            animate={anatomyInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.1 }}
                            className="font-display text-4xl lg:text-6xl leading-[1.1] mt-6 max-w-3xl mx-auto"
                        >
                            The Anatomy of a <span className="text-gold italic">Masterpiece</span>.
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={anatomyInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2 }}
                            className="text-white/60 text-lg mt-6 max-w-2xl mx-auto"
                        >
                            Why our frames cost more, and why they are worth every penny.
                        </motion.p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {anatomyFeatures.map((feature, i) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={anatomyInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.3 + (i * 0.1) }}
                                    className="group glass-strong p-10 rounded-sm relative overflow-hidden hover:border-gold/30 transition-all duration-500"
                                >
                                    {/* Hover Glow */}
                                    <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gold/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                    <div className="relative z-10 flex gap-6">
                                        <div className="flex-shrink-0 w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center group-hover:bg-gold/10 group-hover:border-gold transition-all duration-500">
                                            <Icon className="text-gold" size={24} />
                                        </div>
                                        <div>
                                            <h3 className="font-display text-2xl text-white mb-3">{feature.title}</h3>
                                            <p className="text-white/60 leading-relaxed">{feature.desc}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* 4. CORE VALUES (Brief & Punchy) */}
                <div ref={ref} className="border-t border-white/10 pt-24 mb-20">
                    <div className="text-center mb-16">
                        <h2 className="font-display text-3xl lg:text-4xl text-white">Our Core Values</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: 'Uncompromising Quality', desc: 'Every frame undergoes a rigorous 12-point inspection before it leaves our atelier.' },
                            { title: 'Sustainable Sourcing', desc: 'We use only FSC-certified reclaimed hardwoods and ethically sourced materials.' },
                            { title: 'Lifetime Guarantee', desc: 'Our craftsmanship is so confident, we offer a lifetime structural warranty on every piece.' },
                        ].map((v, i) => (
                            <motion.div
                                key={v.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center px-4"
                            >
                                <div className="font-display text-gold text-5xl mb-4">0{i + 1}</div>
                                <h3 className="font-display text-xl mb-3 text-white">{v.title}</h3>
                                <p className="text-white/60 leading-relaxed text-sm">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* 5. CTA: VISIT OUR ATELIER */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center py-20 glass-strong rounded-sm p-12 lg:p-20 relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.08),transparent_70%)]" />
                    <div className="relative z-10">
                        <h2 className="font-display text-4xl lg:text-5xl text-white mb-6">Experience the Craft in Person.</h2>
                        <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
                            Come, have a cup of coffee with our master artisans. Feel the wood, see the gold leaf, and design your frame in our Mumbai studio.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gold text-ink text-[13px] font-semibold tracking-[0.25em] hover:bg-gold/90 transition-colors group"
                        >
                            BOOK ATELIER VISIT <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </motion.div>

            </div>
        </div>
    );
}