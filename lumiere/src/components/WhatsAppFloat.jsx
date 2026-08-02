import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default React.memo(function WhatsAppFloat() {
    return (
        <motion.a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 3.5, type: 'spring' }}
            whileHover={{ scale: 1.1 }}
            className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-gold"
            aria-label="WhatsApp"
        >
            <MessageCircle size={22} className="text-white" />
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        </motion.a>
    );
});