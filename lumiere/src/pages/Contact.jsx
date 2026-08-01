import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Check, MessageCircle } from 'lucide-react';

export default function Contact() {
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 3500);
    };

    return (
        <div className="pt-32 pb-20 px-6 lg:px-10 min-h-screen bg-ink">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20 max-w-3xl mx-auto"
                >
                    <span className="text-gold text-[11px] tracking-[0.5em] uppercase font-medium">Get In Touch</span>
                    <h1 className="font-display text-5xl lg:text-7xl leading-[1.05] mt-6 mb-8">
                        Let's frame your <span className="text-gold italic">story</span>.
                    </h1>
                    <p className="text-white/60 text-lg leading-relaxed">
                        Share your vision — our design team will craft a bespoke proposal within 24 hours.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left Info */}
                    <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                        <div className="space-y-10 mb-12">
                            <a href="tel:+919999999999" className="flex items-center gap-5 group">
                                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-gold/10 group-hover:border-gold transition-all">
                                    <Phone size={18} className="text-gold" />
                                </div>
                                <div>
                                    <div className="text-[10px] text-white/50 tracking-[0.2em] mb-1">PHONE</div>
                                    <div className="font-medium text-white text-lg">+91 99999 99999</div>
                                </div>
                            </a>
                            <a href="mailto:hello@aurevia.com" className="flex items-center gap-5 group">
                                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-gold/10 group-hover:border-gold transition-all">
                                    <Mail size={18} className="text-gold" />
                                </div>
                                <div>
                                    <div className="text-[10px] text-white/50 tracking-[0.2em] mb-1">EMAIL</div>
                                    <div className="font-medium text-white text-lg">hello@aurevia.com</div>
                                </div>
                            </a>
                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                                    <MapPin size={18} className="text-gold" />
                                </div>
                                <div>
                                    <div className="text-[10px] text-white/50 tracking-[0.2em] mb-1">STUDIO</div>
                                    <div className="font-medium text-white text-lg">Bandra West, Mumbai 400050</div>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="rounded-sm overflow-hidden border border-white/10 aspect-[16/9] mb-10">
                            <iframe
                                title="map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.0!2d72.83!3d19.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m3!3e6!4m0!4m0!5e0!3m2!1sen!2sin!4v1700000000000"
                                className="w-full h-full grayscale opacity-70"
                                loading="lazy"
                            />
                        </div>

                        <a href="https://wa.me/919999999999" target="_blank" rel="noopener" className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#25D366] text-white text-sm font-semibold tracking-[0.2em] hover:bg-[#20b858] transition-colors">
                            <MessageCircle size={18} /> CHAT ON WHATSAPP
                        </a>
                    </motion.div>

                    {/* Form */}
                    <motion.form
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}
                        className="glass-strong rounded-sm p-8 lg:p-12"
                    >
                        <h3 className="font-display text-3xl mb-10 text-white">Request a Quote</h3>
                        <div className="space-y-8">
                            {[
                                { name: 'name', label: 'Your Name', type: 'text' },
                                { name: 'email', label: 'Email Address', type: 'email' },
                                { name: 'phone', label: 'Phone Number', type: 'tel' },
                            ].map((f) => (
                                <div key={f.name} className="relative">
                                    <input
                                        type={f.type}
                                        placeholder=" "
                                        required
                                        className="peer w-full bg-transparent border-b border-white/20 focus:border-gold pt-5 pb-2 outline-none transition-colors text-white"
                                    />
                                    <label className="absolute left-0 top-5 text-white/50 peer-focus:text-gold peer-focus:top-0 peer-[:not(:placeholder-shown)]:top-0 text-[10px] tracking-[0.2em] transition-all pointer-events-none">
                                        {f.label.toUpperCase()}
                                    </label>
                                </div>
                            ))}

                            <div className="relative">
                                <textarea
                                    rows={4}
                                    placeholder=" "
                                    required
                                    className="peer w-full bg-transparent border-b border-white/20 focus:border-gold pt-5 pb-2 outline-none transition-colors resize-none text-white"
                                />
                                <label className="absolute left-0 top-5 text-white/50 peer-focus:text-gold peer-focus:top-0 peer-[:not(:placeholder-shown)]:top-0 text-[10px] tracking-[0.2em] transition-all pointer-events-none">
                                    YOUR MESSAGE
                                </label>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="mt-10 w-full py-4 rounded-full bg-gold text-ink text-[13px] font-semibold tracking-[0.3em] inline-flex items-center justify-center gap-3 hover:bg-gold/90 transition-colors"
                        >
                            {sent ? <><Check size={16} /> SENT SUCCESSFULLY</> : <><Send size={16} /> SEND ENQUIRY</>}
                        </button>
                    </motion.form>
                </div>
            </div>
        </div>
    );
}