import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

export default function PrivacyPolicy() {
    return (
        <>
            <SEO title="Privacy Policy" description="Aurevia's privacy policy and data handling practices." />
            <div className="pt-32 pb-20 px-6 lg:px-10 min-h-screen bg-ink">
                <div className="max-w-3xl mx-auto">
                    <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-gold transition-colors mb-12 group">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-xs tracking-[0.2em] uppercase">Back to Home</span>
                    </Link>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <h1 className="font-display text-4xl lg:text-5xl text-white mb-8">Privacy Policy</h1>
                        <p className="text-white/40 text-sm mb-12">Last updated: August 1, 2026</p>

                        <div className="space-y-10 text-white/70 leading-relaxed">
                            <section>
                                <h2 className="font-display text-2xl text-gold mb-4">1. Information We Collect</h2>
                                <p>At Aurevia, we only collect information necessary to craft your bespoke frames. This includes your name, contact details, and the photographs you share with us for framing purposes.</p>
                            </section>

                            <section>
                                <h2 className="font-display text-2xl text-gold mb-4">2. How We Use Your Data</h2>
                                <p>Your data is used strictly for processing your orders, communicating design mockups, and delivering your final product. We never sell your personal information to third parties.</p>
                            </section>

                            <section>
                                <h2 className="font-display text-2xl text-gold mb-4">3. Photo Privacy</h2>
                                <p>The photographs you share with us remain your intellectual property. We use them solely for the production of your frames and will not publish them on our social media or website without your explicit written consent.</p>
                            </section>

                            <section>
                                <h2 className="font-display text-2xl text-gold mb-4">4. Contact Us</h2>
                                <p>If you have any questions about this policy, please reach out to us at <span className="text-gold">hello@aurevia.com</span>.</p>
                            </section>
                        </div>
                    </motion.div>
                </div>
            </div>
        </>
    );
}