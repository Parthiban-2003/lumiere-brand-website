import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, image }) {
    const siteName = "webtecjhy"; // Your brand name
    const defaultImage = "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1200&q=80"; // Your brand image

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{title} | {siteName}</title>
            <meta name="title" content={`${title} | ${siteName}`} />
            <meta name="description" content={description} />

            {/* Open Graph / Facebook / WhatsApp */}
            <meta property="og:type" content="website" />
            <meta property="og:title" content={`${title} | ${siteName}`} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image || defaultImage} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:title" content={`${title} | ${siteName}`} />
            <meta property="twitter:description" content={description} />
            <meta property="twitter:image" content={image || defaultImage} />
        </Helmet>
    );
}