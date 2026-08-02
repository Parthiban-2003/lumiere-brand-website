import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default React.memo(function TiltCard({ name, tag, img, tall }) {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rx = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 180, damping: 20 });
    const ry = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 20 });
    const glareX = useTransform(x, [-0.5, 0.5], ['0%', '100%']);
    const glareY = useTransform(y, [-0.5, 0.5], ['0%', '100%']);

    const onMove = (e) => {
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
    };
    const onLeave = () => { x.set(0); y.set(0); };

    return (
        <motion.div
            ref={ref}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
            className={`group relative overflow-hidden rounded-sm cursor-pointer ${tall ? 'aspect-[4/5]' : 'aspect-[4/5]'}`}
            data-cursor="hover"
        >
            <motion.img
                src={img}
                alt={name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-80" />
            {/* Glare */}
            <motion.div
                style={{ backgroundPosition: `${glareX} ${glareY}` }}
                className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
            // subtle radial highlight
            />
            <div className="absolute top-5 left-5 glass-strong rounded-full px-3 py-1 text-[10px] tracking-[0.3em]">
                {tag}
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8" style={{ transform: 'translateZ(40px)' }}>
                <div className="flex items-end justify-between">
                    <h3 className="font-display text-2xl lg:text-3xl">{name}</h3>
                    <motion.div
                        whileHover={{ rotate: 45 }}
                        className="w-11 h-11 rounded-full bg-gold text-ink flex items-center justify-center"
                    >
                        <ArrowUpRight size={18} />
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
});