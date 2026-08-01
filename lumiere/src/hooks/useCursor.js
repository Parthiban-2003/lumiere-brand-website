import { useEffect, useRef } from 'react';

export function useCursor() {
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia('(pointer: coarse)').matches) return; 
        const dot = dotRef.current;
        const ring = ringRef.current;
        if (!dot || !ring) return;

        let mx = window.innerWidth / 2, my = window.innerHeight / 2;
        let rx = mx, ry = my;
        let rafId;

        const onMove = (e) => { mx = e.clientX; my = e.clientY; };
        const onOver = (e) => {
            if (e.target.closest('a, button, [data-cursor="hover"]')) ring.classList.add('hover');
            else ring.classList.remove('hover');
        };

        const loop = () => {
            dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
            rx += (mx - rx) * 0.18;
            ry += (my - ry) * 0.18;
            ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
            rafId = requestAnimationFrame(loop);
        };

        window.addEventListener('mousemove', onMove, { passive: true });
        document.addEventListener('mouseover', onOver);
        rafId = requestAnimationFrame(loop);

        return () => {
            window.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseover', onOver);
            cancelAnimationFrame(rafId);
        };
    }, []);

    return { dotRef, ringRef };
}