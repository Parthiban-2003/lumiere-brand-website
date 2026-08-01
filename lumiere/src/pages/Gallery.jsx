import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = ['All', 'Weddings', 'Interiors', 'Portraits', 'Bespoke'];

const galleryItems = [
    { id: 1, cat: 'Weddings', title: 'The Royal Union', client: 'Sharma & Iyer', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&q=80', span: 'col-span-1 md:col-span-2 row-span-2' },
    { id: 2, cat: 'Interiors', title: 'Minimalist Loft', client: 'Bandra Residence', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80', span: 'col-span-1 row-span-1' },
    { id: 3, cat: 'Portraits', title: 'Legacy Portrait', client: 'The Mehta Family', img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80', span: 'col-span-1 row-span-1' },
    { id: 4, cat: 'Bespoke', title: '24K Gold Leaf', client: 'Custom Commission', img: 'https://images.unsplash.com/photo-1544331958-3afb0ad36f3a?w=800&q=80', span: 'col-span-1 md:col-span-1 row-span-2' },
    { id: 5, cat: 'Weddings', title: 'Beachside Vows', client: 'Goa Wedding', img: 'https://images.unsplash.com/photo-1597435877813-00d04fbba06b?w=800&q=80', span: 'col-span-1 row-span-1' },
    { id: 6, cat: 'Interiors', title: 'Dark Academia', client: 'South Mumbai Flat', img: 'https://images.unsplash.com/photo-1582845512747-e42001c95638?w=800&q=80', span: 'col-span-1 md:col-span-2 row-span-1' },
];

export default React.memo(function Gallery() {
    const [activeCat, setActiveCat] = useState('All');
    const [selectedImg, setSelectedImg] = useState(null);

    const filteredItems = activeCat === 'All'
        ? galleryItems
        : galleryItems.filter(item => item.cat === activeCat);

    return (
        <div className="pt-32 pb-20 px-6 lg:px-10 min-h-screen bg-ink overflow-hidden">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20 max-w-3xl mx-auto"
                >
                    <span className="text-gold text-[11px] tracking-[0.5em] uppercase font-medium">The Portfolio</span>
                    <h1 className="font-display text-5xl lg:text-7xl leading-[1.05] mt-6 mb-8">
                        Moments we've <span className="text-gold italic">immortalized</span>.
                    </h1>
                    <p className="text-white/60 text-lg leading-relaxed">
                        A curated selection of our bespoke frames, adorning the homes and hearts of our clients.
                    </p>
                </motion.div>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-20">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCat(cat)}
                            className="relative px-6 py-2 text-sm tracking-[0.2em] text-white/60 hover:text-white transition-colors"
                        >
                            {cat.toUpperCase()}
                            {activeCat === cat && (
                                <motion.div
                                    layoutId="activeGalleryTab"
                                    className="absolute inset-0 border border-gold/50 rounded-full bg-gold/10 -z-10"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* The "Museum Spotlight" Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-4 lg:gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item) => (
                            <GalleryItem
                                key={item.id}
                                item={item}
                                onClick={() => setSelectedImg(item)}
                            />
                        ))}
                    </AnimatePresence>
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-32"
                >
                    <p className="text-white/40 text-sm tracking-[0.2em] mb-6">WANT YOUR STORY FRAMED?</p>
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-3 px-10 py-4 rounded-full border border-gold/30 text-gold text-sm font-semibold tracking-[0.2em] hover:bg-gold hover:text-ink transition-all duration-500"
                    >
                        START YOUR BESPOKE JOURNEY <ArrowUpRight size={16} />
                    </Link>
                </motion.div>
            </div>

            {/* Premium Lightbox */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[9999] bg-ink/98 backdrop-blur-2xl flex items-center justify-center p-6"
                        onClick={() => setSelectedImg(null)}
                    >
                        <button className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:text-gold hover:border-gold transition-all">
                            <X size={24} />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                            className="relative max-w-5xl w-full"
                            onClick={e => e.stopPropagation()}
                        >
                            <img src={selectedImg.img} alt={selectedImg.title} className="w-full h-auto max-h-[80vh] object-contain rounded-sm border border-white/10 shadow-2xl" />
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-ink to-transparent">
                                <h3 className="font-display text-3xl text-white">{selectedImg.title}</h3>
                                <p className="text-gold text-sm tracking-[0.2em] uppercase mt-2">{selectedImg.client}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
});

// --- Individual Gallery Item with Spotlight Effect ---
function GalleryItem({ item, onClick }) {
    const itemRef = useRef(null);

    // Spotlight logic (Mouse tracking without re-renders)
    useEffect(() => {
        const el = itemRef.current;
        if (!el) return;

        const handleMove = (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            el.style.setProperty('--mouse-x', `${x}px`);
            el.style.setProperty('--mouse-y', `${y}px`);
        };

        el.addEventListener('mousemove', handleMove);
        return () => el.removeEventListener('mousemove', handleMove);
    }, []);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className={`group relative overflow-hidden rounded-sm cursor-pointer ${item.span}`}
            onClick={onClick}
        >
            {/* Base Image */}
            <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-ink/60 transition-opacity duration-500 group-hover:opacity-90" />

            {/* The "Spotlight" Reveal Effect */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle 250px at var(--mouse-x, 50%) var(--mouse-y, 50%), transparent 0%, rgba(5,5,5,0.95) 100%)'
                }}
            />

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8 z-10">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }} // Only animates on hover if we use whileHover, but let's use group-hover in CSS for simplicity or just show it
                    className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                >
                    <div className="text-gold text-[10px] tracking-[0.3em] uppercase mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {item.cat}
                    </div>
                    <h3 className="font-display text-2xl lg:text-3xl text-white mb-1">{item.title}</h3>
                    <p className="text-white/60 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                        {item.client}
                    </p>
                </motion.div>
            </div>
        </motion.div>
    );
}