import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
    return (
        <>
            <SEO title="404 - Page Not Found" description="The page you are looking for does not exist." />
            <div className="min-h-screen flex items-center justify-center px-6 bg-ink pt-20">
                <div className="text-center max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="font-display text-[120px] lg:text-[200px] leading-none text-gold/10 select-none">
                            404
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="relative -mt-16 lg:-mt-24"
                    >
                        <h2 className="font-display text-4xl lg:text-5xl text-white mb-6">
                            Lost in the <span className="text-gold italic">Gallery?</span>
                        </h2>
                        <p className="text-white/60 text-lg mb-10 leading-relaxed">
                            The frame you're looking for seems to have been misplaced in our atelier. Let's get you back to the collection.
                        </p>

                        <Link
                            to="/"
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gold text-ink text-[13px] font-semibold tracking-[0.25em] hover:bg-gold/90 transition-colors group"
                        >
                            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                            RETURN HOME
                        </Link>
                    </motion.div>
                </div>
            </div>
        </>
    );
}