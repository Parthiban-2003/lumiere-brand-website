import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function FrameViewer({ config, imageUrl }) {
    const ref = useRef(null);

    // Mouse tracking for 3D tilt
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth spring physics for buttery 60fps movement
    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    // Map mouse position to rotation degrees
    const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

    // Glare effect position
    const glareX = useTransform(mouseX, [-0.5, 0.5], ['0%', '100%']);
    const glareY = useTransform(mouseY, [-0.5, 0.5], ['0%', '100%']);

    const handleMouseMove = (e) => {
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) / rect.width);
        y.set((e.clientY - centerY) / rect.height);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    // Dynamic Styles based on Configurator Selections
    const frameStyles = {
        '24K Gold': 'border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.3)]',
        'Matte Black': 'border-[#1a1a1a] shadow-[0_0_30px_rgba(0,0,0,0.8)]',
        'Natural Walnut': 'border-[#5C4033] shadow-[0_0_30px_rgba(92,64,51,0.5)]',
        'Brushed Silver': 'border-[#C0C0C0] shadow-[0_0_30px_rgba(192,192,192,0.4)]',
    };

    const matStyles = {
        'No Mat': 'p-0',
        'Classic White': 'p-8 bg-[#f8f9fa]',
        'Deep Black': 'p-8 bg-[#111]',
        'Cream': 'p-8 bg-[#f5f5dc]',
    };

    // Aspect Ratios
    const sizeStyles = {
        '8x10 Portrait': 'aspect-[4/5]',
        '10x8 Landscape': 'aspect-[5/4]',
        '12x16 Large': 'aspect-[3/4]',
        'Square 10x10': 'aspect-square',
    };

    return (
        <div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full h-full flex items-center justify-center perspective-[1000px]"
        >
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d'
                }}
                className={`relative w-[80%] max-w-[400px] border-[12px] rounded-sm transition-all duration-500 ${frameStyles[config.finish] || frameStyles['24K Gold']} ${sizeStyles[config.size] || sizeStyles['8x10 Portrait']}`}
            >
                {/* Mat Board Layer */}
                <div className={`w-full h-full transition-all duration-500 ${matStyles[config.mat] || matStyles['No Mat']}`}>
                    {/* The Photo */}
                    <div className="w-full h-full overflow-hidden relative">
                        <img
                            src={imageUrl}
                            alt="Frame Preview"
                            className="w-full h-full object-cover"
                            style={{ transform: 'translateZ(20px)' }} // Parallax pop
                        />
                    </div>
                </div>

                {/* Glass Glare Effect (Moves with mouse) */}
                <motion.div
                    style={{
                        backgroundPosition: `${glareX} ${glareY}`,
                        transform: 'translateZ(30px)'
                    }}
                    className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay"
                />
            </motion.div>
        </div>
    );
}