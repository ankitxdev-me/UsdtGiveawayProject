'use client';

import { useState, useEffect } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract } from 'wagmi';
import { parseEther, formatEther } from 'viem';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { CheckCircle2, ShieldAlert, Sparkles, Wallet, Award, CheckSquare, Coins } from 'lucide-react';
import confetti from 'canvas-confetti';
import GatewayABI from '../contracts/GatewayABI.json';

const CONTRACT_ADDRESS = '0x09c89Ec2a7aB637D2da4b775A88C268761a8d202';

export default function HowItWorks() {
    const { isConnected, address } = useAccount();
    
    // Read contract values using wagmi
    const { data: claimFee } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'claimFee',
    });

    const { data: hasClaimed, refetch: refetchClaimStatus } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'hasClaimed',
        args: [address],
        query: {
            enabled: !!address,
        }
    });

    const { data: hash, writeContract, isPending } = useWriteContract();
    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

    useEffect(() => {
        if (isSuccess) {
            refetchClaimStatus();
            confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.6 },
                colors: ['#F3BA2F', '#26A17B', '#ffffff']
            });
        }
    }, [isSuccess, refetchClaimStatus]);

    const handleClaim = async () => {
        try {
            const getCookie = (name: string) => {
                if (typeof document === 'undefined') return '';
                return document.cookie.split('; ').reduce((r, v) => {
                    const parts = v.split('=');
                    return parts[0] === name ? decodeURIComponent(parts[1] || '') : r;
                }, '');
            };

            const referrerCookie = getCookie('referrer_address');
            const referrerAddress = (referrerCookie && referrerCookie.startsWith('0x') && referrerCookie.length === 42)
                ? referrerCookie
                : '0x0000000000000000000000000000000000000000';

            writeContract({
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: GatewayABI as any,
                functionName: 'claimTokens',
                args: [referrerAddress],
                value: claimFee ? (claimFee as bigint) : parseEther('0.008'),
            });
        } catch (e) {
            console.error(e);
        }
    };

    const formattedClaimFee = claimFee ? formatEther(claimFee as bigint) : '0.008';

    const steps = [
        {
            number: '1',
            title: 'Connect Wallet',
            desc: 'Link your Web3 Wallet (MetaMask, Trust Wallet, or similar) securely via our top navigation bar.',
            icon: Wallet,
            action: (
                <div className="mt-6 flex justify-center w-full">
                    {isConnected ? (
                        <div className="flex items-center gap-2 text-usdt-green font-sans font-bold bg-usdt-light border border-usdt-green/30 py-2.5 px-6 rounded-2xl text-xs uppercase tracking-wider">
                            <CheckCircle2 className="w-5 h-5 text-usdt-green" /> Wallet Connected
                        </div>
                    ) : (
                        <ConnectButton.Custom>
                            {({ openConnectModal }) => (
                                <button
                                    onClick={openConnectModal}
                                    className="bg-binance-gold hover:bg-yellow-500 text-shared-black font-space font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider premium-btn border border-yellow-400 w-full"
                                >
                                    Link Wallet Now
                                </button>
                            )}
                        </ConnectButton.Custom>
                    )}
                </div>
            )
        },
        {
            number: '2',
            title: 'Complete Tasks',
            desc: 'Follow on X, Join our Telegram community, refer friends, and verify your interactive user task lists.',
            icon: CheckSquare,
            action: (
                <div className="mt-6 flex justify-center w-full">
                    <button
                        onClick={() => document.getElementById('reward-tasks')?.scrollIntoView({ behavior: 'smooth' })}
                        className="bg-binance-card hover:bg-binance-dark text-binance-gold hover:text-yellow-500 font-space font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider premium-btn border border-binance-gold/30 hover:border-binance-gold/60 w-full"
                    >
                        View Social Tasks
                    </button>
                </div>
            )
        },
        {
            number: '3',
            title: 'Earn Entries',
            desc: 'Earn entry multipliers for each task. The more entries you gather, the higher your prize drawing winning rate.',
            icon: Award,
            action: (
                <div className="mt-6 flex justify-center w-full">
                    <div className="bg-binance-card border border-shared-gray-600/10 py-3 px-6 rounded-2xl text-center w-full">
                        <span className="text-shared-white/70 font-sans font-bold text-[11px] uppercase tracking-wider">
                            BASE RATE
                        </span>
                        <span className="block text-xl font-space font-black text-binance-gold mt-0.5">
                            +100 Entries / Task
                        </span>
                    </div>
                </div>
            )
        },
        {
            number: '4',
            title: 'Win USDT',
            desc: 'Draws take place automatically. Claimed tickets are recorded on-chain, and rewards are distributed instantly.',
            icon: Coins,
            action: (
                <div className="mt-6 flex justify-center w-full">
                    {hasClaimed ? (
                        <div className="w-full py-3.5 rounded-xl font-space font-bold text-xs uppercase tracking-widest text-center text-usdt-green bg-usdt-light border border-usdt-green/30 flex items-center justify-center gap-2">
                            <CheckCircle2 className="w-5 h-5" /> Ticket Claimed! ✓
                        </div>
                    ) : (
                        <button
                            onClick={() => document.getElementById('reward-tasks')?.scrollIntoView({ behavior: 'smooth' })}
                            className="w-full py-3.5 rounded-xl font-space font-bold text-xs uppercase tracking-widest text-white transition-all transform active:scale-95 flex items-center justify-center gap-2 shadow-md border bg-usdt-green hover:bg-usdt-dark-green border-usdt-dark-green hover:shadow-usdt-glow cursor-pointer"
                        >
                            <Sparkles className="w-4.5 h-4.5 animate-pulse text-binance-gold" /> claim your 200 $
                        </button>
                    )}
                </div>
            )
        }
    ];

    return (
        <section id="how-to-participate" className="py-24 bg-binance-dark relative z-10 text-shared-white select-none border-b border-shared-white/5">
            {/* Soft Ambient Gold Glows */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 pointer-events-none z-0">
                <div className="w-[350px] h-[350px] rounded-full bg-binance-gold/5 blur-[90px]" />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-6xl">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-xs uppercase font-space font-extrabold text-binance-gold tracking-widest bg-binance-gold/10 border border-binance-gold/20 py-1.5 px-4 rounded-full mb-6 inline-block">
                        ROADMAP TO WEALTH
                    </span>
                    <h2 className="font-space font-black text-4xl md:text-5xl text-shared-white mb-4 uppercase">
                        How To <span className="text-binance-gold">Participate</span>
                    </h2>
                    <p className="font-sans text-shared-white/60 text-lg max-w-xl mx-auto leading-relaxed">
                        Claiming your giveaway ticket is extremely simple. Follow our audited 4-step secure crypto roadmap below.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch relative">
                    {steps.map((step, idx) => {
                        const Icon = step.icon;
                        return (
                            <div
                                key={step.number}
                                className="bg-binance-card border border-shared-gray-600/10 rounded-[28px] p-6 flex flex-col justify-between hover:border-binance-gold/30 hover:shadow-binance-glow transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden"
                            >
                                {/* Mega Step Number in Corner */}
                                <div className="absolute -top-3 -right-2 text-7xl font-space font-black text-shared-white/5 group-hover:text-binance-gold/5 select-none pointer-events-none">
                                    0{step.number}
                                </div>

                                <div className="flex flex-col text-left">
                                    {/* Icon container */}
                                    <div className="w-12 h-12 rounded-2xl bg-binance-dark border border-binance-gold/20 flex items-center justify-center mb-6 text-binance-gold group-hover:bg-binance-gold group-hover:text-shared-black transition-colors duration-300 shadow-inner">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="font-space font-extrabold text-xl text-shared-white mb-3 tracking-wide">
                                        {step.title}
                                    </h3>
                                    <p className="font-sans text-shared-white/60 text-xs leading-relaxed">
                                        {step.desc}
                                    </p>
                                </div>

                                {step.action}
                            </div>
                        );
                    })}
                </div>

                {/* Secure Guarantee Banner */}
                {!hasClaimed && isConnected && (
                    <p className="text-center text-xs text-shared-white/40 mt-8 flex items-center justify-center gap-1.5 font-semibold">
                        <ShieldAlert className="w-4.5 h-4.5 text-binance-gold animate-pulse shrink-0" />
                        Gas optimization enabled. BNB contract interaction fees are locked securely inside the pool.
                    </p>
                )}
            </div>
        </section>
    );
}
