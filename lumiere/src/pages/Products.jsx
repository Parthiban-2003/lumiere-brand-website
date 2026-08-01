import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const products = [
    { id: 'royal-heritage', name: 'The Royal Heritage', category: 'Wedding', tag: 'Best Seller', desc: '24K gold-leafed solid teak wood.', img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1000&q=80' },
    { id: 'lumina-led', name: 'Lumina LED Glow', category: 'LED', tag: 'New Arrival', desc: 'Warm backlit halo, smart touch.', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80' },
    { id: 'memory-wall', name: 'Memory Wall Collage', category: 'Collage', tag: 'Handcrafted', desc: 'Multi-photo storytelling layout.', img: 'https://images.unsplash.com/photo-1597435877813-00d04fbba06b?w=800&q=80' },
    { id: 'minimalist-glass', name: 'Minimalist Glass', category: 'Modern', tag: 'Premium', desc: 'Float-mount museum crystal glass.', img: 'https://images.unsplash.com/photo-1582845512747-e42001c95638?w=800&q=80' },
];

export default function Products() {
    const navigate = useNavigate();
    const [activeCat, setActiveCat] = useState('All');
    const categories = ['All', 'Wedding', 'LED', 'Collage', 'Modern'];

    const filtered = activeCat === 'All' ? products : products.filter(p => p.category === activeCat);

    return (
        <div className="pt-32 pb-20 px-6 lg:px-10 min-h-screen bg-ink">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
                    <span className="text-gold text-[11px] tracking-[0.5em] uppercase font-medium">The Collection</span>
                    <h1 className="font-display text-5xl lg:text-7xl leading-[1.05] mt-4">
                        Five signature finishes, <br /><span className="text-gold italic">endlessly personalised.</span>
                    </h1>
                </motion.div>

                {/* Filters */}
                <div className="flex flex-wrap gap-6 mb-16 border-b border-white/10 pb-6">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCat(cat)}
                            className={`text-sm tracking-[0.2em] transition-colors ${activeCat === cat ? 'text-gold' : 'text-white/50 hover:text-white'}`}
                        >
                            {cat.toUpperCase()}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filtered.map((p, i) => (
                        <motion.div
                            key={p.id}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            onClick={() => navigate(`/products/${p.id}`)}
                            className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer"
                        >
                            <img src={p.img} alt={p.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                            <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink/60 backdrop-blur-md border border-white/10">
                                <Sparkles size={12} className="text-gold" />
                                <span className="text-[10px] tracking-[0.2em] text-white/90 uppercase">{p.tag}</span>
                            </div>

                            <div className="absolute inset-x-0 bottom-0 p-8">
                                <h3 className="font-display text-3xl text-white mb-2">{p.name}</h3>
                                <p className="text-white/60 text-sm mb-6">{p.desc}</p>
                                <div className="flex items-center gap-2 text-gold text-xs tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                                    View Details <ArrowUpRight size={14} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}