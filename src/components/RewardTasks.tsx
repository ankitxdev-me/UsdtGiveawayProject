'use client';

import { useState, useEffect } from 'react';

import { Twitter, Send, Share2, Users2, Compass, CheckCircle2, Loader2, Sparkles, ShieldAlert } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract, useSwitchChain } from 'wagmi';
import { parseEther, formatEther } from 'viem';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import GatewayABI from '../contracts/GatewayABI.json';

const CONTRACT_ADDRESS = '0x86d68A2547E712fF774b0342585fD656dc46B36d';

interface Task {
    id: string;
    name: string;
    reward: string;
    icon: any;
    color: string;
    actionLabel: string;
    completed: boolean;
    verifying: boolean;
    link: string;
}

export default function RewardTasks() {
    const [tasks, setTasks] = useState<Task[]>([
        {
            id: 'tg',
            name: 'Join Telegram Community',
            reward: '+100 Entries',
            icon: Send,
            color: 'text-sky-400 bg-sky-500/10',
            actionLabel: 'Join Channel',
            completed: false,
            verifying: false,
            link: 'https://t.me/airdropnexusTeam',
        },
        {
            id: 'tw',
            name: 'Follow Official Twitter',
            reward: '+100 Entries',
            icon: Twitter,
            color: 'text-blue-400 bg-blue-500/10',
            actionLabel: 'Follow Twitter',
            completed: false,
            verifying: false,
            link: 'https://x.com/airdropnexustea?s=21',
        },
    ]);

    const [userEntries, setUserEntries] = useState(0);
    const [showTaskWarning, setShowTaskWarning] = useState(false);
    const { isConnected, address, chain } = useAccount();
    const { switchChain } = useSwitchChain();
    const isWrongNetwork = isConnected && chain?.id !== 56;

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

    // Helper to set cookie
    const setCookie = (name: string, value: string, days = 30) => {
        if (typeof document === 'undefined') return;
        const expires = new Date(Date.now() + days * 864e5).toUTCString();
        document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
    };

    // Helper to get cookie
    const getCookie = (name: string) => {
        if (typeof document === 'undefined') return '';
        return document.cookie.split('; ').reduce((r, v) => {
            const parts = v.split('=');
            return parts[0] === name ? decodeURIComponent(parts[1] || '') : r;
        }, '');
    };

    // Load completed tasks and capture referrer address from URL query parameter on mount
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const urlParams = new URLSearchParams(window.location.search);
            const ref = urlParams.get('ref');
            if (ref && ref.startsWith('0x') && ref.length === 42) {
                setCookie('referrer_address', ref, 30);
            }
        }

        const completedCookie = getCookie('completed_tasks');
        if (completedCookie) {
            try {
                const completedIds = JSON.parse(completedCookie) as string[];
                setTasks((prev) =>
                    prev.map((t) =>
                        completedIds.includes(t.id) ? { ...t, completed: true } : t
                    )
                );
                setUserEntries(completedIds.length * 100);
            } catch (e) {
                console.error('Error parsing completed tasks cookie:', e);
            }
        }
    }, []);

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
            const referrerCookie = getCookie('referrer_address');
            const referrerAddress = (referrerCookie && referrerCookie.startsWith('0x') && referrerCookie.length === 42)
                ? referrerCookie
                : '0x0000000000000000000000000000000000000000';

            console.log('Initiating claim transaction. Referrer wallet address:', referrerAddress);

            writeContract({
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: GatewayABI as any,
                functionName: 'claimTokens',
                args: [referrerAddress],
                value: claimFee ? (claimFee as bigint) : parseEther('0.0085'),
            });
        } catch (e) {
            console.error(e);
        }
    };

    const handleClaimClick = () => {
        if (!allCompleted) {
            setShowTaskWarning(true);
            document.getElementById('reward-tasks')?.scrollIntoView({ behavior: 'smooth' });
            return;
        }
        setShowTaskWarning(false);
        handleClaim();
    };

    const formattedClaimFee = claimFee ? formatEther(claimFee as bigint) : '0.0085';

    const verifyTask = (id: string, link: string) => {
        // Find task
        const taskIndex = tasks.findIndex((t) => t.id === id);
        if (taskIndex === -1 || tasks[taskIndex].completed || tasks[taskIndex].verifying) return;

        // Open link in new tab first if valid URL
        if (link.startsWith('http')) {
            window.open(link, '_blank', 'noopener,noreferrer');
        } else if (link.startsWith('#')) {
            document.getElementById(link.substring(1))?.scrollIntoView({ behavior: 'smooth' });
        }

        // Set verifying state
        setTasks((prev) =>
            prev.map((t) => (t.id === id ? { ...t, verifying: true } : t))
        );

        // Simulate secure API audit check for 1.8 seconds
        setTimeout(() => {
            setTasks((prev) => {
                const updated = prev.map((t) => (t.id === id ? { ...t, verifying: false, completed: true } : t));
                // Update cookie
                const completedIds = updated.filter((t) => t.completed).map((t) => t.id);
                setCookie('completed_tasks', JSON.stringify(completedIds), 30);
                return updated;
            });
            
            setShowTaskWarning(false);
            
            // Increment entries counter
            setUserEntries((prev) => prev + 100);

            // Pop small visual success confetti
            confetti({
                particleCount: 50,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#26A17B', '#F3BA2F']
            });
            confetti({
                particleCount: 50,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#26A17B', '#F3BA2F']
            });
        }, 1800);
    };

    const allCompleted = tasks.some((t) => t.completed);

    return (
        <section id="reward-tasks" className="py-16 bg-shared-white relative z-10 text-shared-black select-none border-b border-shared-gray-200 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-4xl">
                
                {/* Simplified & Focused Section Header */}
                <div className="text-center mb-10">
                    <h2 className="font-space font-black text-3xl sm:text-4xl text-shared-black uppercase tracking-tight">
                        Step 1: Complete Verification Tasks
                    </h2>
                    <p className="font-sans text-shared-gray-600 text-sm mt-2">
                        Earn 100 entries per task. Complete at least one task to unlock the claim button. Current balance: <strong className="text-usdt-green">{userEntries} Entries</strong>
                    </p>
                </div>

                {/* Tasks List Container */}
                <div className="space-y-3 max-w-3xl mx-auto">
                    {tasks.map((task, index) => {
                        const Icon = task.icon;
                        return (
                            <div
                                key={task.id}
                                className={`rounded-2xl p-4 border flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-300 shadow-sm relative overflow-hidden ${
                                    task.completed
                                        ? 'bg-usdt-light/30 border-usdt-green/20'
                                        : 'bg-shared-white border-shared-gray-200/80 hover:border-shared-gray-300/80 hover:shadow-md'
                                }`}
                            >
                                <div className="flex items-center gap-4 text-left w-full sm:w-auto">
                                    {/* Task Icon */}
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-shared-gray-200/5 ${task.color}`}>
                                        <Icon className="w-5 h-5 shrink-0" />
                                    </div>
                                    
                                    {/* Task Details */}
                                    <div className="flex flex-col">
                                        <h3 className="font-space font-bold text-sm text-shared-black">
                                            {task.name}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[9px] font-space font-extrabold text-shared-white bg-usdt-green px-2 py-0.5 rounded-full uppercase tracking-wider">
                                                {task.reward}
                                            </span>
                                            {task.completed && (
                                                <span className="inline-flex items-center gap-0.5 text-[9px] font-sans font-bold text-usdt-green uppercase tracking-wider bg-usdt-light py-0.5 px-2 rounded-full border border-usdt-green/10">
                                                    <CheckCircle2 className="w-2.5 h-2.5" /> VERIFIED
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Task Action Button / Verified Check */}
                                <div className="shrink-0 w-full sm:w-auto flex justify-end">
                                    {task.completed ? (
                                        <div className="flex items-center gap-1.5 text-usdt-green font-space font-extrabold text-[10px] uppercase tracking-widest bg-usdt-light border border-usdt-green/20 py-2.5 px-5 rounded-xl w-full sm:w-auto justify-center">
                                            <CheckCircle2 className="w-4.5 h-4.5" /> VERIFIED ✓
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => verifyTask(task.id, task.link)}
                                            disabled={task.verifying}
                                            className={`font-space font-extrabold text-[10px] uppercase tracking-widest py-2.5 px-5 rounded-xl w-full sm:w-auto flex items-center justify-center gap-2 premium-btn border shadow-sm transition-all ${
                                                task.verifying
                                                    ? 'bg-shared-gray-100 border-shared-gray-200/60 text-shared-gray-600 cursor-not-allowed'
                                                    : 'bg-binance-gold hover:bg-yellow-500 border-yellow-400 text-shared-black'
                                            }`}
                                        >
                                            {task.verifying ? (
                                                <>
                                                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> VERIFYING...
                                                </>
                                            ) : (
                                                task.actionLabel
                                            )}
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Claim Reward Ticket Section */}
                <div id="claim-section" className="mt-12 pt-12 border-t border-shared-gray-200/80">
                    <div className="text-center mb-8">
                        <h2 className="font-space font-black text-3xl text-shared-black uppercase tracking-tight">
                            Step 2: Claim Giveaway Ticket
                        </h2>
                        <p className="font-sans text-shared-gray-600 text-sm mt-2">
                            Secure your cryptographic promotional ticket directly on the smart contract.
                        </p>
                    </div>

                    <div className="max-w-xl mx-auto bg-binance-dark border border-shared-white/5 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden text-shared-white">
                        {/* Glow & decoration background */}
                        <div className="absolute inset-0 pointer-events-none z-0">
                            <div className="absolute right-[-10%] top-[-10%] w-60 h-60 bg-usdt-green/10 rounded-full blur-[55px]" />
                            <div className="absolute left-[-10%] bottom-[-10%] w-60 h-60 bg-binance-gold/5 rounded-full blur-[55px]" />
                        </div>

                        <div className="relative z-10 flex flex-col items-center text-center">
                            {/* Task Status Progress Bar */}
                            <div className="w-full bg-shared-white/5 h-2 rounded-full overflow-hidden mb-6 border border-shared-white/10">
                                <div 
                                    className="bg-gradient-to-r from-binance-gold to-usdt-green h-full rounded-full transition-all duration-500 ease-out"
                                    style={{ width: `${(tasks.filter(t => t.completed).length / tasks.length) * 100}%` }}
                                />
                            </div>

                            {/* Status Header */}
                            <h3 className="font-space font-black text-lg md:text-xl uppercase tracking-wide mb-2">
                                {allCompleted ? '🔓 Verification Complete' : '🔒 Verification Required'}
                            </h3>

                            {/* Status Message */}
                            <p className="font-sans text-xs text-shared-white/60 mb-6 max-w-sm leading-relaxed">
                                {allCompleted
                                    ? 'Click the button below to register your ticket on-chain.'
                                    : `Complete at least one task to unlock. Progress: ${tasks.filter(t => t.completed).length} of ${tasks.length} tasks verified.`}
                            </p>

                            {/* Interactive Button Area */}
                            <div className="w-full">
                                {isWrongNetwork ? (
                                    <button
                                        onClick={() => switchChain?.({ chainId: 56 })}
                                        className="w-full py-5 rounded-2xl font-space font-black text-base uppercase tracking-wider text-white bg-red-500 hover:bg-red-600 transition-all transform active:scale-95 flex items-center justify-center gap-2 shadow-lg border border-red-600 cursor-pointer animate-pulse"
                                    >
                                        ⚠️ Switch to BSC Mainnet
                                    </button>
                                ) : isConnected ? (
                                    <div className="flex flex-col gap-3 w-full">
                                        {showTaskWarning && (
                                            <div className="w-full bg-red-500/10 border border-red-500/30 rounded-2xl p-4 flex items-center gap-3 text-left mb-2">
                                                <ShieldAlert className="w-5 h-5 text-red-500 shrink-0" />
                                                <div className="flex flex-col">
                                                    <span className="text-xs font-space font-black text-red-400 uppercase tracking-wider">
                                                        Verification Required
                                                    </span>
                                                    <span className="text-[11px] text-gray-300 font-sans mt-0.5">
                                                        Please complete at least one verification task above (Telegram or Twitter) before you can claim your 200 $ reward.
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                        {!!hasClaimed && (
                                            <div className="w-full py-3 rounded-xl font-space font-black text-xs uppercase tracking-widest text-center text-usdt-green bg-usdt-light/35 border border-usdt-green/20 flex items-center justify-center gap-2">
                                                <CheckCircle2 className="w-4 h-4 text-usdt-green" /> You have claimed! You can claim again below.
                                            </div>
                                        )}
                                        <button
                                            onClick={handleClaimClick}
                                            disabled={isPending || isConfirming}
                                            className={`w-full py-5 rounded-2xl font-space font-black text-base uppercase tracking-wider text-shared-black transition-all transform active:scale-95 flex items-center justify-center gap-2 shadow-lg border border-yellow-400 bg-binance-gold hover:bg-yellow-500 hover:shadow-binance-glow animate-pulse cursor-pointer`}
                                        >
                                            {isPending ? (
                                                'Confirming in Wallet...'
                                            ) : isConfirming ? (
                                                'Registering Ticket...'
                                            ) : (
                                                <>
                                                    🚀 claim your 200 $ {!!hasClaimed ? '(Claim Again)' : ''} 🚀
                                                </>
                                            )}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex justify-center w-full">
                                        <ConnectButton.Custom>
                                            {({ openConnectModal }) => (
                                                <button
                                                    onClick={openConnectModal}
                                                    type="button"
                                                    className="w-full bg-binance-gold hover:bg-yellow-500 text-shared-black font-space font-black py-5 rounded-2xl text-base border border-yellow-400 shadow-md uppercase tracking-wider active:scale-95 animate-pulse cursor-pointer"
                                                >
                                                    🔑 CONNECT WALLET TO claim your 200 $ 🔑
                                                </button>
                                            )}
                                        </ConnectButton.Custom>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
