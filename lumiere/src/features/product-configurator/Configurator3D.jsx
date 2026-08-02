import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

export default function Configurator3D({ product }) {
    const [config, setConfig] = useState({
        finish: '24K Gold',
        size: '8x10 Portrait',
        mat: 'Classic White',
    });

    // --- 3D Tilt Logic ---
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });
    const rotateX = useTransform(mouseY, [-0.5, 0.5], [12, -12]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-12, 12]);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) / rect.width);
        y.set((e.clientY - centerY) / rect.height);
    };

    const handleMouseLeave = () => { x.set(0); y.set(0); };

    // --- Configuration Options ---
    const options = {
        finish: [
            { name: '24K Gold', color: '#D4AF37' },
            { name: 'Matte Black', color: '#1a1a1a' },
            { name: 'Natural Walnut', color: '#5C4033' },
            { name: 'Brushed Silver', color: '#C0C0C0' },
        ],
        size: ['8x10 Portrait', '10x8 Landscape', '12x16 Large', 'Square 10x10'],
        mat: ['No Mat', 'Classic White', 'Deep Black', 'Cream'],
    };

    // --- Dynamic Styles ---
    const getFrameBorder = () => {
        const selected = options.finish.find(f => f.name === config.finish);
        return selected ? selected.color : '#D4AF37';
    };

    const getMatStyle = () => {
        switch (config.mat) {
            case 'Classic White': return { padding: '8%', background: '#f8f9fa' };
            case 'Deep Black': return { padding: '8%', background: '#111' };
            case 'Cream': return { padding: '8%', background: '#f5f5dc' };
            default: return { padding: '0', background: 'transparent' };
        }
    };

    const getSizeStyle = () => {
        switch (config.size) {
            case '10x8 Landscape': return { aspectRatio: '5/4', width: '90%' };
            case '12x16 Large': return { aspectRatio: '3/4', width: '70%' };
            case 'Square 10x10': return { aspectRatio: '1/1', width: '80%' };
            default: return { aspectRatio: '4/5', width: '75%' };
        }
    };

    return (
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* LEFT: 3D Interactive Viewer */}
            <motion.div
                initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative aspect-square glass-strong rounded-sm flex items-center justify-center perspective-[1000px] cursor-crosshair"
            >
                <motion.div
                    style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                    className="relative transition-all duration-500"
                >
                    {/* The Frame Border */}
                    <div
                        className="rounded-sm shadow-2xl transition-colors duration-500"
                        style={{
                            border: `16px solid ${getFrameBorder()}`,
                            boxShadow: `0 20px 50px -10px ${getFrameBorder()}40`,
                            ...getSizeStyle()
                        }}
                    >
                        {/* The Mat Board */}
                        <div className="w-full h-full transition-all duration-500" style={getMatStyle()}>
                            {/* The Photo */}
                            <div className="w-full h-full overflow-hidden relative">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                    style={{ transform: 'translateZ(10px)' }}
                                />
                                {/* Glass Glare Effect */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* 3D Hint Badge */}
                <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink/60 backdrop-blur-md border border-white/10">
                    <Sparkles size={12} className="text-gold" />
                    <span className="text-[10px] tracking-[0.2em] text-white/90 uppercase">Drag to Rotate</span>
                </div>
            </motion.div>

            {/* RIGHT: Controls & Details */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <span className="text-gold text-[11px] tracking-[0.5em] uppercase font-medium">Customize Your Frame</span>
                <h2 className="font-display text-4xl lg:text-5xl mt-4 mb-2">{product.name}</h2>
                <p className="text-white/60 text-lg mb-10">{product.price}</p>

                <div className="space-y-8">
                    {/* Finish Selector */}
                    <div>
                        <h3 className="text-[11px] tracking-[0.3em] text-white/50 uppercase mb-4">Frame Finish</h3>
                        <div className="flex flex-wrap gap-3">
                            {options.finish.map(f => (
                                <button
                                    key={f.name}
                                    onClick={() => setConfig(prev => ({ ...prev, finish: f.name }))}
                                    className={`group relative w-12 h-12 rounded-full border-2 transition-all duration-300 ${config.finish === f.name ? 'border-gold scale-110' : 'border-white/10 hover:border-white/30'
                                        }`}
                                    style={{ background: f.color }}
                                    title={f.name}
                                >
                                    {config.finish === f.name && (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <Check size={16} className={f.name === 'Matte Black' || f.name === 'Natural Walnut' ? 'text-white' : 'text-ink'} />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Size Selector */}
                    <div>
                        <h3 className="text-[11px] tracking-[0.3em] text-white/50 uppercase mb-4">Dimensions</h3>
                        <div className="flex flex-wrap gap-3">
                            {options.size.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setConfig(prev => ({ ...prev, size }))}
                                    className={`px-5 py-2.5 rounded-full text-xs tracking-wider transition-all duration-300 border ${config.size === size
                                            ? 'bg-gold text-ink border-gold font-semibold'
                                            : 'bg-white/5 text-white/70 border-white/10 hover:border-gold/50'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Mat Selector */}
                    <div>
                        <h3 className="text-[11px] tracking-[0.3em] text-white/50 uppercase mb-4">Mat Board</h3>
                        <div className="flex flex-wrap gap-3">
                            {options.mat.map(mat => (
                                <button
                                    key={mat}
                                    onClick={() => setConfig(prev => ({ ...prev, mat }))}
                                    className={`px-5 py-2.5 rounded-full text-xs tracking-wider transition-all duration-300 border ${config.mat === mat
                                            ? 'bg-gold text-ink border-gold font-semibold'
                                            : 'bg-white/5 text-white/70 border-white/10 hover:border-gold/50'
                                        }`}
                                >
                                    {mat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CTA Button */}
                <button className="mt-12 w-full py-4 rounded-full bg-gold text-ink text-[13px] font-semibold tracking-[0.25em] hover:bg-gold/90 transition-colors flex items-center justify-center gap-2">
                    REQUEST THIS DESIGN <Check size={16} />
                </button>
            </motion.div>
        </div>
    );
}