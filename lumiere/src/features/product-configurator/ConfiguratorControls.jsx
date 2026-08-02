import React from 'react';
import { motion } from 'framer-motion';

const options = {
    finish: ['24K Gold', 'Matte Black', 'Natural Walnut', 'Brushed Silver'],
    size: ['8x10 Portrait', '10x8 Landscape', '12x16 Large', 'Square 10x10'],
    mat: ['No Mat', 'Classic White', 'Deep Black', 'Cream'],
};

export default function ConfiguratorControls({ config, setConfig }) {
    const updateConfig = (key, value) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="space-y-8">
            {/* Finish Selector */}
            <div>
                <h3 className="text-[11px] tracking-[0.3em] text-gold uppercase mb-4">Frame Finish</h3>
                <div className="flex flex-wrap gap-3">
                    {options.finish.map(finish => (
                        <button
                            key={finish}
                            onClick={() => updateConfig('finish', finish)}
                            className={`px-5 py-2.5 rounded-full text-xs tracking-wider transition-all duration-300 border ${config.finish === finish
                                    ? 'bg-gold text-ink border-gold'
                                    : 'bg-white/5 text-white/70 border-white/10 hover:border-gold/50'
                                }`}
                        >
                            {finish}
                        </button>
                    ))}
                </div>
            </div>

            {/* Size Selector */}
            <div>
                <h3 className="text-[11px] tracking-[0.3em] text-gold uppercase mb-4">Dimensions</h3>
                <div className="flex flex-wrap gap-3">
                    {options.size.map(size => (
                        <button
                            key={size}
                            onClick={() => updateConfig('size', size)}
                            className={`px-5 py-2.5 rounded-full text-xs tracking-wider transition-all duration-300 border ${config.size === size
                                    ? 'bg-gold text-ink border-gold'
                                    : 'bg-white/5 text-white/70 border-white/10 hover:border-gold/50'
                                }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Mat Board Selector */}
            <div>
                <h3 className="text-[11px] tracking-[0.3em] text-gold uppercase mb-4">Mat Board</h3>
                <div className="flex flex-wrap gap-3">
                    {options.mat.map(mat => (
                        <button
                            key={mat}
                            onClick={() => updateConfig('mat', mat)}
                            className={`px-5 py-2.5 rounded-full text-xs tracking-wider transition-all duration-300 border ${config.mat === mat
                                    ? 'bg-gold text-ink border-gold'
                                    : 'bg-white/5 text-white/70 border-white/10 hover:border-gold/50'
                                }`}
                        >
                            {mat}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}