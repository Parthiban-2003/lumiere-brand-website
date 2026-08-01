import { useEffect, useRef, useState } from 'react';

export function useCountUp(target, duration = 1800, start = false) {
    const [value, setValue] = useState(0);
    const started = useRef(false);
    useEffect(() => {
        if (!start || started.current) return;
        started.current = true;
        const t0 = performance.now();
        let raf;
        const tick = (now) => {
            const p = Math.min(1, (now - t0) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(target * eased));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [start, target, duration]);
    return value;
}