'use client';

import { useState, useEffect } from 'react';
import { ShieldCheck, Award, Flame, Users, Calendar } from 'lucide-react';
import { useLiveStats } from '@/hooks/useLiveStats';

export default function Hero() {
    const liveStats = useLiveStats();

    // Dynamic countdown timer for the card ending on June 30, 2026
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        const targetDate = new Date('2026-06-30T00:00:00Z').getTime();

        const updateTimer = () => {
            const now = Date.now();
            const difference = targetDate - now;

            if (difference <= 0) {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            setTimeLeft({ days, hours, minutes, seconds });
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, []);

    const formatNumber = (num: number) => num.toString().padStart(2, '0');

    return (
        <section 
            id="hero" 
            className="relative min-h-screen w-full flex items-center pt-24 overflow-hidden z-10 select-none bg-binance-dark bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/banner-ng.jpg')" }}
        >
            {/* Gradient Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/10 pointer-events-none z-0" />

            {/* Split Decorative Background Glows */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute left-[15%] top-[25%] w-[450px] h-[450px] rounded-full bg-binance-gold/5 blur-[120px] hero-glow-left" />
                <div className="absolute right-[15%] bottom-[15%] w-[550px] h-[550px] rounded-full bg-usdt-green/5 blur-[140px] hero-glow-right" />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 w-full py-16 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    {/* Left Column: Binance Side (Headline & Subtitle) */}
                    <div className="lg:col-span-7 flex flex-col text-left">
                        {/* Binance & Tether Joint Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-binance-gold/10 border border-binance-gold/25 text-binance-gold font-sans font-bold text-xs uppercase tracking-widest mb-6 w-fit shadow-md backdrop-blur-sm">
                            <Flame className="w-4 h-4 text-binance-gold animate-pulse" />
                            BN-POOL × USD-T Launchpool Promotion
                        </div>

                        {/* Mega Headline */}
                        <h1 className="font-space font-extrabold text-[36px] sm:text-[54px] lg:text-[75px] xl:text-[85px] tracking-tighter leading-[0.95] text-shared-white mb-6 uppercase">
                            <span className="text-binance-gold filter drop-shadow-[0_4px_12px_rgba(243,186,47,0.25)]">WIN</span>
                            <br />
                            <span className="text-usdt-green prize-glow drop-shadow-[0_4px_12px_rgba(38,161,123,0.3)]">50,000 USDT</span>
                            <br />
                            <span className="text-shared-white">IN THE BIGGEST</span>
                            <br />
                            <span className="text-shared-white/90">CRYPTO GIVEAWAY</span>
                            <br />
                            <span className="text-shared-white/80 font-bold text-[24px] sm:text-[36px] lg:text-[48px] xl:text-[54px]">OF THE YEAR</span>
                        </h1>

                        {/* Subtitle */}
                        <p className="font-sans text-base sm:text-lg lg:text-[19px] text-shared-white/80 max-w-xl leading-relaxed mb-10">
                            Complete tasks, invite friends and enter for a chance to win real USDT. Safely managed by audited BN-POOL contract structures.
                        </p>

                        {/* Call to action badges */}
                        <div className="flex flex-wrap items-center gap-6 mt-2">
                            <div className="flex items-center gap-2 text-shared-white/60 font-semibold text-sm bg-binance-card/40 px-4 py-2 rounded-xl border border-shared-white/5">
                                <ShieldCheck className="w-5 h-5 text-usdt-green" /> Smart Contract Audited
                            </div>
                            <div className="flex items-center gap-2 text-shared-white/60 font-semibold text-sm bg-binance-card/40 px-4 py-2 rounded-xl border border-shared-white/5">
                                <Award className="w-5 h-5 text-binance-gold" /> Zero Gas Fee Claims
                            </div>
                        </div>
                    </div>

                    {/* Right Column: USDT Side (Giveaway Card) */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-end items-center mt-8 lg:mt-0">
                        <div className="w-full max-w-[520px] h-[620px] bg-shared-white rounded-[32px] p-5 sm:p-8 flex flex-col justify-between shadow-2xl border border-shared-gray-200/60 relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-usdt-glow">
                            {/* Card Background Overlay Lines */}
                            <div className="absolute inset-0 pointer-events-none opacity-5">
                                <div className="absolute w-[600px] h-[600px] rounded-full border-[30px] border-usdt-green -right-1/4 -bottom-1/4" />
                            </div>

                            {/* Header Label inside Card */}
                            <div className="flex justify-between items-center z-10">
                                <div className="flex items-center gap-2 bg-usdt-light border border-usdt-green/30 px-3.5 py-1.5 rounded-full text-usdt-green font-space font-bold text-xs uppercase tracking-wider">
                                    <Flame className="w-4 h-4 text-usdt-green animate-pulse" /> Live Giveaway
                                </div>
                                <span className="text-shared-gray-600 font-sans font-bold text-xs uppercase tracking-widest">
                                    Promotion Pool
                                </span>
                            </div>

                            {/* Prize Pool Display */}
                            <div className="flex flex-col text-left mt-4 z-10">
                                <span className="text-shared-gray-600 font-sans font-bold text-xs uppercase tracking-widest mb-1.5">
                                    Total Prize Pool
                                </span>
                                <span className="text-[54px] font-space font-black text-shared-black tracking-tight leading-none">
                                    50,000 <span className="text-usdt-green">USDT</span>
                                </span>
                                <div className="w-full bg-shared-gray-100 h-2 rounded-full overflow-hidden mt-4">
                                    <div className="w-3/4 bg-usdt-green h-full rounded-full" />
                                </div>
                            </div>

                            {/* Key Stats inside Card */}
                            <div className="grid grid-cols-2 gap-6 py-6 border-y border-shared-gray-200/80 my-4 text-left z-10">
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-1.5 text-shared-gray-600 font-bold text-xs uppercase tracking-wider mb-1">
                                        <Users className="w-4 h-4 text-usdt-green" /> Participants
                                    </div>
                                    <span className="text-3xl font-space font-black text-shared-black">
                                        {liveStats.participants.toLocaleString()}+
                                    </span>
                                </div>
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-1.5 text-shared-gray-600 font-bold text-xs uppercase tracking-wider mb-1">
                                        <Calendar className="w-4 h-4 text-binance-gold" /> Total Entries
                                    </div>
                                    <span className="text-3xl font-space font-black text-shared-black">
                                        {liveStats.entries.toLocaleString()}
                                    </span>
                                </div>
                            </div>

                            {/* Countdown Ticking Component */}
                            <div className="flex flex-col text-left z-10">
                                <span className="text-shared-gray-600 font-sans font-bold text-xs uppercase tracking-widest mb-3 text-center">
                                    GIVEAWAY CLOSES IN
                                </span>
                                <div className="grid grid-cols-4 gap-2 sm:gap-3 text-center">
                                    {/* Days */}
                                    <div className="flex flex-col bg-shared-gray-100/90 rounded-2xl p-2 sm:p-2.5 border border-shared-gray-200/60 shadow-sm">
                                        <span className="text-xl sm:text-2xl font-space font-black text-shared-black">
                                            {formatNumber(timeLeft.days)}
                                        </span>
                                        <span className="text-[9px] sm:text-[10px] font-bold text-shared-gray-600 uppercase mt-0.5">Days</span>
                                    </div>
                                    {/* Hours */}
                                    <div className="flex flex-col bg-shared-gray-100/90 rounded-2xl p-2 sm:p-2.5 border border-shared-gray-200/60 shadow-sm">
                                        <span className="text-xl sm:text-2xl font-space font-black text-shared-black">
                                            {formatNumber(timeLeft.hours)}
                                        </span>
                                        <span className="text-[9px] sm:text-[10px] font-bold text-shared-gray-600 uppercase mt-0.5">Hours</span>
                                    </div>
                                    {/* Minutes */}
                                    <div className="flex flex-col bg-shared-gray-100/90 rounded-2xl p-2 sm:p-2.5 border border-shared-gray-200/60 shadow-sm">
                                        <span className="text-xl sm:text-2xl font-space font-black text-shared-black">
                                            {formatNumber(timeLeft.minutes)}
                                        </span>
                                        <span className="text-[9px] sm:text-[10px] font-bold text-shared-gray-600 uppercase mt-0.5">Mins</span>
                                    </div>
                                    {/* Seconds */}
                                    <div className="flex flex-col bg-usdt-green text-shared-white rounded-2xl p-2 sm:p-2.5 border border-usdt-dark-green shadow-sm animate-pulse">
                                        <span className="text-xl sm:text-2xl font-space font-black">
                                            {formatNumber(timeLeft.seconds)}
                                        </span>
                                        <span className="text-[9px] sm:text-[10px] font-bold uppercase mt-0.5 opacity-90">Secs</span>
                                    </div>
                                </div>
                            </div>

                            {/* Claim CTA inside Card */}
                            <button
                                onClick={() => document.getElementById('reward-tasks')?.scrollIntoView({ behavior: 'smooth' })}
                                className="w-full bg-binance-gold hover:bg-yellow-500 text-shared-black font-space font-extrabold py-4 rounded-2xl mt-5 shadow-lg shadow-binance-gold/20 uppercase tracking-widest text-sm premium-btn border border-yellow-400 z-10"
                            >
                                claim your 200 $
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
