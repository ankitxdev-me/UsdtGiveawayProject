'use client';

import { motion } from 'framer-motion';

export default function TrustSection() {
    const logos = [
        {
            name: 'BN-POOL',
            icon: (
                <svg className="w-8 h-8 text-binance-gold fill-current" viewBox="0 0 24 24">
                    <path d="M12 0l-3.3 3.3L12 6.6l3.3-3.3L12 0zm-5.4 5.4L3.3 8.7 6.6 12l3.3-3.3-3.3-3.3zm10.8 0L14.1 8.7l3.3 3.3 3.3-3.3-3.3-3.3zM12 7.2l-3.3 3.3L12 13.8l3.3-3.3L12 7.2zM5.4 12l-3.3 3.3 3.3 3.3 3.3-3.3-3.3-3.3zm13.2 0l-3.3 3.3 3.3 3.3 3.3-3.3-3.3-3.3zM12 14.4l-3.3 3.3L12 21l3.3-3.3-3.3-3.3zm-5.4 5.4l-3.3 3.3L6.6 24l3.3-3.3-3.3-3.3zm10.8 0l-3.3 3.3 3.3 3.3 3.3-3.3-3.3-3.3z" />
                </svg>
            ),
        },
        {
            name: 'USD-T',
            icon: (
                <svg className="w-8 h-8 text-usdt-green fill-current" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.566 9.395h-3.414v8.32H10.85v-8.32H7.434V6.993h9.132v2.402zm-4.566-3.69c-2.316 0-4.195-.494-4.195-1.103s1.879-1.103 4.195-1.103c2.316 0 4.195.56 1.25 1.25-.56 1.25-1.25 1.25z" />
                </svg>
            ),
        },
        {
            name: 'CoinMarketCap',
            icon: (
                <svg className="w-8 h-8 text-[#172852] dark:text-sky-300 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c0 .83-.67 1.5-1.5 1.5S10 17.33 10 16.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5zm-.75-7.75c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25z" />
                </svg>
            ),
        },
        {
            name: 'Trust Wallet',
            icon: (
                <svg className="w-8 h-8 text-blue-500 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0S3 2.5 3 7.5V15c0 5 9 9 9 9s9-4 9-9V7.5C21 2.5 12 0 12 0zm0 17.5c-3 0-5.5-2.5-5.5-5.5S9 6.5 12 6.5 17.5 9 17.5 12s-2.5 5.5-5.5 5.5z" />
                </svg>
            ),
        },
        {
            name: 'OKX',
            icon: (
                <svg className="w-8 h-8 text-shared-black dark:text-shared-white fill-current" viewBox="0 0 24 24">
                    <path d="M0 0h6v6H0zm9 0h6v6H9zm9 0h6v6H18zM0 9h6v6H0zm9 0h6v6H9zm9 0h6v6H18zM0 18h6v6H0zm9 0h6v6H9zm9 0h6v6H18z" />
                </svg>
            ),
        },
        {
            name: 'Bybit',
            icon: (
                <svg className="w-8 h-8 text-orange-500 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14H11v-2h2v2zm2.5-4.5c0 1.93-1.57 3.5-3.5 3.5h-1v-2h1c.83 0 1.5-.67 1.5-1.5S14.33 10 13.5 10h-1v-2h1c1.93 0 3.5 1.57 3.5 3.5z" />
                </svg>
            ),
        },
    ];

    return (
        <section className="py-16 bg-[#F8FFF9] relative z-10 select-none border-b border-shared-gray-200/60 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-5xl">
                
                <div className="flex flex-col items-center">
                    <span className="text-[10px] font-space font-extrabold text-shared-gray-600 uppercase tracking-widest mb-8">
                        TRUSTED AND AUDITED BY LEADING Web3 PLATFORMS
                    </span>

                    {/* Logo Wrap layout */}
                    <div className="flex flex-wrap items-center justify-center gap-10 md:gap-14 w-full">
                        {logos.map((logo, idx) => (
                            <motion.div
                                key={logo.name}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 0.7, y: 0 }}
                                viewport={{ once: true }}
                                whileHover={{ opacity: 1, scale: 1.06 }}
                                transition={{ duration: 0.25 }}
                                className="flex items-center gap-2.5 grayscale hover:grayscale-0 cursor-pointer"
                            >
                                {logo.icon}
                                <span className="font-space font-extrabold text-md text-shared-black tracking-tight uppercase leading-none">
                                    {logo.name}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
