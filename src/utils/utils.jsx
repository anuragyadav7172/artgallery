/**
 * Application Configuration
 * Centralizes environment variables and app-wide constants
 */

const config = {
    app: {
        name: 'Odisha Tribal Art Gallery',
        description: 'Authentic Tribal Art from Odisha',
        version: '1.0.0',
        port: process.env.PORT || 3000,
        env: process.env.NODE_ENV || 'development',

        // Base URL logic for Client Side vs Server Side
        baseUrl: typeof window !== 'undefined'
            ? window.location.origin
            : process.env.NEXT_PUBLIC_BASE_URL || `http://localhost:${process.env.PORT || 3000}`
    },
    currency: {
        symbol: process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$',
        code: 'USD'
    },
    api: {
        // Placeholder for future API endpoints
        baseUrl: process.env.NEXT_PUBLIC_API_URL || '/api',
        timeout: 5000,
    },
    socials: {
        facebook: 'https://facebook.com',
        twitter: 'https://twitter.com',
        instagram: 'https://instagram.com',
    }
};

export default config;
