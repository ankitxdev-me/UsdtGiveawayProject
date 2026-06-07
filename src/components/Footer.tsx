'use client';

import { Send, Twitter, ShieldAlert, Award, Compass, Heart } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="relative w-full overflow-hidden border-t border-shared-gray-200/20">
            {/* Split Grid Background layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[380px] w-full items-stretch">
                
                {/* LEFT SIDE: Binance Theme (Dark) */}
                <div className="bg-binance-dark text-shared-white p-8 md:p-16 flex flex-col justify-between text-left relative">
                    {/* Decorative yellow glow */}
                    <div className="absolute left-0 bottom-0 w-60 h-60 bg-binance-gold/5 rounded-full blur-[65px] pointer-events-none" />

                    <div className="relative z-10 flex flex-col gap-6">
                        {/* Title & Brand */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-binance-gold to-yellow-600 flex items-center justify-center shadow-lg">
                                <span className="text-shared-black font-space font-black text-base select-none">B</span>
                            </div>
                            <span className="font-space font-black text-xl tracking-tight uppercase">
                                BN-POOL <span className="text-binance-gold">LAUNCHPOOL</span>
                            </span>
                        </div>

                        <p className="font-sans text-xs text-shared-white/55 max-w-sm leading-relaxed">
                            Securing global decentralized markets. BN-POOL Launchpool promo distributes real assets in coordination with global ecosystem standard regulations.
                        </p>

                        {/* Social Link Badge list */}
                        <div className="flex gap-4 mt-2">
                            <a
                                href="https://x.com/airdropnexustea?s=21"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-lg bg-binance-card hover:bg-binance-gold text-shared-white hover:text-shared-black flex items-center justify-center border border-shared-white/5 transition-all duration-200"
                            >
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a
                                href="https://t.me/airdropnexusTeam"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-lg bg-binance-card hover:bg-binance-gold text-shared-white hover:text-shared-black flex items-center justify-center border border-shared-white/5 transition-all duration-200"
                            >
                                <Send className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <div className="relative z-10 text-[10px] text-shared-white/40 font-semibold tracking-wider mt-12 md:mt-0 uppercase">
                        © 2026 BN-POOL. All rights reserved.
                    </div>
                </div>

                {/* Vertical Divider Line for desktop */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-shared-white/10 z-20 pointer-events-none" />

                {/* RIGHT SIDE: Tether USDT Theme (Green) */}
                <div className="bg-usdt-dark-green text-shared-white p-8 md:p-16 flex flex-col justify-between text-left relative">
                    {/* Decorative green glow */}
                    <div className="absolute right-0 top-0 w-60 h-60 bg-usdt-green/10 rounded-full blur-[65px] pointer-events-none" />

                    <div className="relative z-10 flex flex-col gap-6">
                        {/* Title & Brand */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-usdt-green to-emerald-600 flex items-center justify-center shadow-lg border border-shared-white/20">
                                <span className="text-shared-white font-space font-black text-sm select-none">₮</span>
                            </div>
                            <span className="font-space font-black text-xl tracking-tight uppercase">
                                USD-T <span className="text-usdt-light">REWARDS</span>
                            </span>
                        </div>

                        <p className="font-sans text-xs text-shared-white/70 max-w-sm leading-relaxed">
                            The worlds premier stable currency. Providing absolute trust and liquidity reserves backed by audited blockchain collateral.
                        </p>

                        {/* Navigation link tags */}
                        <div className="flex flex-wrap gap-4 mt-2">
                            <a href="#hero" className="text-xs text-shared-white/80 hover:text-usdt-light font-bold transition-colors">
                                Giveaway
                            </a>
                            <a href="#reward-tasks" className="text-xs text-shared-white/80 hover:text-usdt-light font-bold transition-colors">
                                Tasks
                            </a>
                            <a href="#winners" className="text-xs text-shared-white/80 hover:text-usdt-light font-bold transition-colors">
                                Showcase
                            </a>
                            <a href="#faq" className="text-xs text-shared-white/80 hover:text-usdt-light font-bold transition-colors">
                                FAQ
                            </a>
                        </div>
                    </div>

                    <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[10px] text-shared-white/50 font-semibold tracking-wider mt-12 md:mt-0 uppercase w-full">
                        <span>© 2026 USD-T Rewards. All rights reserved.</span>
                        <span className="flex items-center gap-1">
                            Made with <Heart className="w-3 h-3 text-red-400 fill-current animate-pulse" /> for Web3
                        </span>
                    </div>
                </div>

            </div>
        </footer>
    );
}
