'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Users, Sparkles, Share2, HelpCircle } from 'lucide-react';
import { useAccount } from 'wagmi';

export default function ReferralSystem() {
    const [copied, setCopied] = useState(false);
    const { address, isConnected } = useAccount();
    const [refLink, setRefLink] = useState('');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const baseUrl = window.location.origin;
            if (isConnected && address) {
                setRefLink(`${baseUrl}?ref=${address}`);
            } else {
                setRefLink(`${baseUrl}?ref=0x0000000000000000000000000000000000000000`);
            }
        }
    }, [address, isConnected]);

    const handleCopy = () => {
        if (!refLink) return;
        navigator.clipboard.writeText(refLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section id="referral-system" className="py-24 bg-binance-dark relative z-10 text-shared-white select-none border-b border-shared-white/5">
            {/* Ambient glows inside dark referral segment */}
            <div className="absolute right-0 top-1/4 w-[400px] h-[400px] bg-usdt-green/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute left-[10%] bottom-[10%] w-[300px] h-[300px] bg-binance-gold/5 rounded-full blur-[90px] pointer-events-none" />

            <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-5xl">
                
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-xs uppercase font-space font-extrabold text-binance-gold tracking-widest bg-binance-gold/10 border border-binance-gold/20 py-1.5 px-4 rounded-full mb-6 inline-block">
                        PROMOTIONAL ADVANTAGE
                    </span>
                    {/* Spec Headline: Invite Friends. Earn More Chances. */}
                    <h2 className="font-space font-black text-4xl sm:text-5xl text-shared-white mb-4 uppercase">
                        Invite Friends.<br />
                        <span className="text-binance-gold">Get 25% ($50) reward.</span>
                    </h2>
                    <p className="font-sans text-shared-white/60 text-base max-w-xl mx-auto leading-relaxed">
                        Share your unique referral credentials with friends and receive 25% ($50 to you) when they claim their giveaway tickets.
                    </p>
                </div>

                {/* Referral Box Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-4xl mx-auto">
                    
                    {/* Left 5 Columns: Referral Details */}
                    <div className="lg:col-span-5 text-left flex flex-col gap-6">
                        <div className="flex gap-4 items-start">
                            <div className="w-10 h-10 rounded-xl bg-binance-gold/15 flex items-center justify-center shrink-0 border border-binance-gold/30">
                                <Sparkles className="w-5 h-5 text-binance-gold" />
                            </div>
                            <div>
                                <h3 className="font-space font-bold text-base text-shared-white uppercase tracking-wider">
                                    Instant Reward Credits
                                </h3>
                                <p className="font-sans text-xs text-shared-white/60 mt-1 leading-relaxed">
                                    Receive a static +100 entries directly added to your reward balance for every valid friend connection.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="w-10 h-10 rounded-xl bg-usdt-green/15 flex items-center justify-center shrink-0 border border-usdt-green/30">
                                <Users className="w-5 h-5 text-usdt-green" />
                            </div>
                            <div>
                                <h3 className="font-space font-bold text-base text-shared-white uppercase tracking-wider">
                                    Unlimited Multipliers
                                </h3>
                                <p className="font-sans text-xs text-shared-white/60 mt-1 leading-relaxed">
                                    There is absolutely no cap on friends referred. Rake in up to 10,000+ extra entries through smart sharing.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="w-10 h-10 rounded-xl bg-shared-white/10 flex items-center justify-center shrink-0 border border-shared-white/10">
                                <HelpCircle className="w-5 h-5 text-shared-white/75" />
                            </div>
                            <div>
                                <h3 className="font-space font-bold text-base text-shared-white uppercase tracking-wider">
                                    Sybil Bot Protection
                                </h3>
                                <p className="font-sans text-xs text-shared-white/60 mt-1 leading-relaxed">
                                    Our smart contract verifies that referred wallets register active entries to count towards your reward balances.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right 7 Columns: Spec Referral Box with background: linear-gradient(135deg, #F3BA2F, #26A17B) */}
                    <div className="lg:col-span-7 w-full flex justify-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="w-full bg-gradient-to-br from-binance-gold to-usdt-green rounded-[32px] p-8 text-left shadow-2xl relative overflow-hidden group transition-all duration-300 hover:shadow-usdt-glow border border-shared-white/10"
                        >
                            {/* Decorative Grid Mesh */}
                            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:16px_16px]" />

                            <div className="flex flex-col relative z-10 justify-between h-full">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-[10px] font-space font-black text-shared-black bg-shared-white/95 py-1.5 px-3 rounded-full uppercase tracking-wider">
                                        PROMO CODE MULTIPLIER
                                    </span>
                                    <Share2 className="w-5 h-5 text-shared-white/90 shrink-0" />
                                </div>

                                <h3 className="font-space font-black text-[28px] sm:text-[34px] leading-tight text-shared-white uppercase tracking-wide mb-3">
                                    Refer & Receive <br />
                                    25% ($50 to you)
                                </h3>
                                
                                <p className="font-sans text-shared-white/85 max-w-md leading-relaxed mb-8">
                                    Share your unique link. When your friends claim their 200 $ giveaway ticket, you instantly receive 25% ($50) directly.
                                </p>

                                {/* Interactive Clipboard Input */}
                                <div className="flex flex-col sm:flex-row items-center gap-3 w-full bg-shared-black/20 p-2 rounded-2xl border border-shared-white/15">
                                    <input
                                        type="text"
                                        readOnly
                                        value={refLink}
                                        className="bg-transparent font-mono text-[11px] sm:text-xs text-shared-white/90 px-3 py-2.5 focus:outline-none w-full select-all font-semibold"
                                    />
                                    <button
                                        onClick={handleCopy}
                                        className="bg-shared-white hover:bg-shared-gray-100 text-shared-black font-space font-extrabold text-xs uppercase tracking-widest py-3 px-6 rounded-xl premium-btn shrink-0 w-full sm:w-auto flex items-center justify-center gap-2"
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="w-4 h-4 text-usdt-green" /> COPIED!
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-4 h-4" /> COPY LINK
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>

            </div>
        </section>
    );
}
