'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Gift, Award, Users, Globe } from 'lucide-react';
import { useLiveStats } from '@/hooks/useLiveStats';

// Reusable CountUp animation element for premium feeling
function CountUpNumber({ value, suffix = '', duration = 2 }: { value: number; suffix?: string; duration?: number }) {
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString() + suffix);
    const spanRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const controls = animate(count, value, { duration: duration, ease: 'easeOut' });
        const unsubscribe = rounded.onChange((v) => {
            if (spanRef.current) {
                spanRef.current.textContent = v;
            }
        });
        return () => {
            controls.stop();
            unsubscribe();
        };
    }, [value, duration, count, rounded]);

    return <span ref={spanRef}>0{suffix}</span>;
}

export default function LiveStats() {
    const liveStats = useLiveStats();
    const stats = [
        {
            label: 'Participants',
            value: liveStats.participants,
            suffix: '+',
            icon: Users,
            color: 'text-usdt-green bg-usdt-light/70',
        },
        {
            label: 'Entries Created',
            value: liveStats.entries,
            suffix: '',
            icon: Award,
            color: 'text-binance-gold bg-yellow-500/10',
        },
        {
            label: 'USDT Allocated',
            value: 50000,
            suffix: ' USDT',
            icon: Gift,
            color: 'text-emerald-500 bg-emerald-500/10',
        },
        {
            label: 'Countries Joined',
            value: 95,
            suffix: '+',
            icon: Globe,
            color: 'text-blue-500 bg-blue-500/10',
        },
    ];

    return (
        <section id="prize-pool" className="py-24 bg-shared-white relative z-10 text-shared-black select-none border-b border-shared-gray-200">
            {/* Ambient Background Grid Pattern */}
            <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

            <div className="container mx-auto px-6 md:px-12 relative z-10 w-full text-center">
                {/* Prize Pool Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto flex flex-col items-center mb-16"
                >
                    <span className="text-xs uppercase font-space font-extrabold text-usdt-green tracking-widest bg-usdt-light border border-usdt-green/30 py-1.5 px-4 rounded-full mb-6">
                        DISTRIBUTION POOL
                    </span>
                    
                    {/* Spec: Headline '$50,000 USDT Prize Pool', size 110px font weight 900, USDT Green, Glow Effect */}
                    <div className="relative group mb-6">
                        {/* Glow Behind the text */}
                        <div className="absolute inset-0 bg-usdt-green/20 rounded-full blur-3xl opacity-60 pointer-events-none" />
                        <h2 className="font-space font-black text-[42px] sm:text-[70px] lg:text-[110px] tracking-tighter leading-none text-usdt-green filter drop-shadow-[0_8px_24px_rgba(38,161,123,0.35)] hover:scale-105 transition-transform duration-300">
                            $50,000 USDT
                        </h2>
                    </div>

                    <h3 className="font-space font-extrabold text-2xl sm:text-3xl lg:text-4xl text-shared-black/90 uppercase tracking-wide leading-tight">
                        Prize Pool
                    </h3>
                    
                    <p className="font-sans text-md sm:text-lg text-shared-gray-600 max-w-xl leading-relaxed mt-4">
                        All prize allocations are fully locked on the BN-POOL Smart Chain. Daily distributions are processed instantly to secure drawing winners.
                    </p>
                </motion.div>

                {/* Live Stats Grid: Spec repeat(4, 1fr), background white, 24px border radius, custom counter and card hovers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mt-6">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="bg-shared-white border border-shared-gray-200/80 rounded-[24px] p-8 flex flex-col items-center justify-center text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden"
                            >
                                {/* Glow Accent inside each card */}
                                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-tr from-usdt-green/5 to-transparent" />

                                {/* Icon container with zoom on hover */}
                                <div className={`p-4 rounded-full ${stat.color} mb-6 transition-transform duration-300 group-hover:scale-110 shrink-0`}>
                                    <Icon className="w-8 h-8" />
                                </div>

                                {/* Count up animation stats numbers */}
                                <div className="text-3xl sm:text-4xl font-space font-black text-shared-black mb-3">
                                    <CountUpNumber value={stat.value} suffix={stat.suffix} />
                                </div>

                                <div className="text-xs text-shared-gray-600 font-sans font-bold tracking-widest uppercase mt-0.5">
                                    {stat.label}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
