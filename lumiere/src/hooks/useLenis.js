import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

let instance = null;
export function useLenis() {
    useEffect(() => {
        if (instance) return;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        instance = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            smoothTouch: false,
        });
        if (!prefersReduced) {
            function raf(time) { instance.raf(time); requestAnimationFrame(raf); }
            requestAnimationFrame(raf);
        }
        return () => { instance.destroy(); instance = null; };
    }, []);
    return instance;
}