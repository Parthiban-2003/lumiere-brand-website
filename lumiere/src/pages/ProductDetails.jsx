import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Configurator3D from '../features/product-configurator/Configurator3D';
import CertificateCard from '../features/certificate/CertificateCard';

const productData = {
    'royal-heritage': {
        name: 'The Royal Heritage',
        price: 'Starts from ₹12,500',
        img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1000&q=80',
    },
    'lumina-led': {
        name: 'Lumina LED Glow',
        price: 'Starts from ₹8,500',
        img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1000&q=80',
    }
};

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = productData[id] || productData['royal-heritage'];

    return (
        <div className="pt-32 pb-20 px-6 lg:px-10 min-h-screen bg-ink">
            <div className="max-w-7xl mx-auto">
                {/* Back Button */}
                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/60 hover:text-gold transition-colors mb-12 group">
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-xs tracking-[0.2em] uppercase">Back to Collection</span>
                </button>

                <CertificateCard productName={product.name} />
                {/* 3D Configurator Section */}
                <Configurator3D product={product} />
            </div>
        </div>
    );
}