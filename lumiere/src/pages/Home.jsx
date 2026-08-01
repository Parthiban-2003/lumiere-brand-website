import React, { lazy, Suspense } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../pages/About';
import Products from '../pages/Products';
import Services from '../components/Services';
import Gallery from './Gallery';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import Contact from './Contact';
import Footer from '../components/Footer';

const WhatsAppFloat = lazy(() => import('../components/WhatsAppFloat'));

export default function Home() {
    return (
        <main className="relative bg-ink text-white">
            <Navbar />
            <Hero />
            <About />
            <Products />
            <Services />
            <Gallery />
            <Process />
            <Testimonials />
            <Contact />
            <Footer />
            <Suspense fallback={null}>
                <WhatsAppFloat />
            </Suspense>
        </main>
    );
}