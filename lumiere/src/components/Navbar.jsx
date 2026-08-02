import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
];

export default React.memo(function Navbar() {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { scrollY } = useScroll();

    const bg = useTransform(scrollY, [0, 100], ['rgba(5,5,5,0)', 'rgba(5,5,5,0.95)']);
    const blur = useTransform(scrollY, [0, 100], [0, 20]);

    const handleNav = (path) => {
        setOpen(false);
        if (path.startsWith('/#')) {
            // If it's a section on the home page
            if (location.pathname !== '/') {
                navigate('/');
                setTimeout(() => {
                    const el = document.querySelector(path);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            } else {
                const el = document.querySelector(path);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            navigate(path);
        }
    };

    return (
        <>
            <motion.header
                style={{ backgroundColor: bg, backdropFilter: useTransform(blur, (v) => `blur(${v}px)`) }}
                className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 transition-colors duration-500"
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <button onClick={() => handleNav('/')} className="flex items-center gap-3 group">
                        <div className="w-10 h-10 border border-gold/40 flex items-center justify-center group-hover:border-gold transition-colors">
                            <span className="font-display text-gold text-sm tracking-wider">WT</span>
                        </div>
                        <span className="font-display text-xl tracking-[0.35em] text-white group-hover:text-gold transition-colors">
                            WEBTECJKY
                        </span>
                    </button>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-8 xl:gap-12">
                        {links.map((l) => (
                            <button
                                key={l.name}
                                onClick={() => handleNav(l.path)}
                                className={`text-[13px] tracking-[0.25em] transition-colors duration-300 py-2 ${location.pathname === l.path ? 'text-gold' : 'text-white/60 hover:text-gold'
                                    }`}
                            >
                                {l.name.toUpperCase()}
                            </button>
                        ))}
                    </nav>

                    {/* CTA */}
                    <button
                        onClick={() => handleNav('/#contact')}
                        className="hidden lg:inline-flex px-8 py-2.5 rounded-full border border-gold/30 text-[11px] font-semibold tracking-[0.3em] text-gold hover:bg-gold hover:text-ink transition-all duration-500"
                    >
                        ENQUIRE
                    </button>

                    {/* Mobile Toggle */}
                    <button className="lg:hidden text-gold p-2" onClick={() => setOpen((v) => !v)}>
                        {open ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            {open && (
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="fixed inset-0 z-40 bg-ink/98 backdrop-blur-2xl lg:hidden flex flex-col items-center justify-center gap-8"
                >
                    {links.map((l, i) => (
                        <motion.button
                            key={l.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            onClick={() => handleNav(l.path)}
                            className="font-display text-3xl text-white/80 hover:text-gold transition-colors tracking-[0.3em]"
                        >
                            {l.name.toUpperCase()}
                        </motion.button>
                    ))}
                </motion.div>
            )}
        </>
    );
});