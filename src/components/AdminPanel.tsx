'use client';

import { useState, useEffect } from 'react';

import { Settings, X, Shield, RefreshCw, LogOut, Pause, Play, Download, CheckCircle2, AlertTriangle, ArrowRightLeft } from 'lucide-react';
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt, useSwitchChain } from 'wagmi';
import { parseEther, formatEther } from 'viem';
import GatewayABI from '../contracts/GatewayABI.json';

const CONTRACT_ADDRESS = '0x86d68A2547E712fF774b0342585fD656dc46B36d';

export default function AdminPanel() {
    const { address, isConnected, chain } = useAccount();
    const { switchChain } = useSwitchChain();
    const isWrongNetwork = isConnected && chain?.id !== 56;
    const [isOpen, setIsOpen] = useState(false);

    // States for inputs
    const [newTokenAddress, setNewTokenAddress] = useState('');
    const [withdrawTokenAmount, setWithdrawTokenAmount] = useState('');
    const [newRate, setNewRate] = useState('');
    const [newClaimFee, setNewClaimFee] = useState('');
    const [newClaimAmount, setNewClaimAmount] = useState('');
    const [newRefReward, setNewRefReward] = useState('');
    const [newMaxBuy, setNewMaxBuy] = useState('');
    const [newTreasuryWallet, setNewTreasuryWallet] = useState('');

    // --- Read Contract States ---
    const { data: ownerAddress, refetch: refetchOwner } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'owner',
    });

    const isOwner = isConnected && address && ownerAddress && 
        address.toLowerCase() === (ownerAddress as string).toLowerCase();

    const { data: currentToken, refetch: refetchToken } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'token',
        query: { enabled: !!isOwner }
    });

    const { data: currentRate, refetch: refetchRate } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'tokensPerBNB',
        query: { enabled: !!isOwner }
    });

    const { data: currentClaimFee, refetch: refetchClaimFee } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'claimFee',
        query: { enabled: !!isOwner }
    });

    const { data: currentClaimAmount, refetch: refetchClaimAmount } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'claimAmount',
        query: { enabled: !!isOwner }
    });

    const { data: currentRefReward, refetch: refetchRefReward } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'referralReward',
        query: { enabled: !!isOwner }
    });

    const { data: currentMaxBuy, refetch: refetchMaxBuy } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'maxBuyPerTx',
        query: { enabled: !!isOwner }
    });

    const { data: currentTreasuryWallet, refetch: refetchTreasuryWallet } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'treasuryWallet',
        query: { enabled: !!isOwner }
    });

    const { data: isPaused, refetch: refetchPaused } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'paused',
        query: { enabled: !!isOwner }
    });

    const { data: tokenBalance, refetch: refetchTokenBalance } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'getTokenBalance',
        query: { enabled: !!isOwner }
    });

    const { data: bnbBalance, refetch: refetchBnbBalance } = useReadContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: GatewayABI,
        functionName: 'getBNBBalance',
        query: { enabled: !!isOwner }
    });

    // Write Hook
    const { writeContract, data: txHash } = useWriteContract();
    const { isLoading: isTxPending, isSuccess: isTxSuccess } = useWaitForTransactionReceipt({ hash: txHash });

    // Refetch all when any transaction completes
    useEffect(() => {
        if (isTxSuccess) {
            refetchOwner();
            refetchToken();
            refetchRate();
            refetchClaimFee();
            refetchClaimAmount();
            refetchRefReward();
            refetchMaxBuy();
            refetchTreasuryWallet();
            refetchPaused();
            refetchTokenBalance();
            refetchBnbBalance();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isTxSuccess]);

    // Populate fields when data is loaded
    useEffect(() => {
        if (currentToken) setNewTokenAddress(currentToken as string);
        if (currentRate) setNewRate(formatEther(currentRate as bigint));
        if (currentClaimFee) setNewClaimFee(formatEther(currentClaimFee as bigint));
        if (currentClaimAmount) setNewClaimAmount(formatEther(currentClaimAmount as bigint));
        if (currentRefReward) setNewRefReward(formatEther(currentRefReward as bigint));
        if (currentMaxBuy) setNewMaxBuy(formatEther(currentMaxBuy as bigint));
        if (currentTreasuryWallet) setNewTreasuryWallet(currentTreasuryWallet as string);
    }, [currentToken, currentRate, currentClaimFee, currentClaimAmount, currentRefReward, currentMaxBuy, currentTreasuryWallet]);

    if (!isOwner) return null;

    // --- Admin Transaction Triggers ---
    const triggerWrite = (functionName: string, args: any[], value?: bigint) => {
        try {
            writeContract({
                address: CONTRACT_ADDRESS as `0x${string}`,
                abi: GatewayABI,
                functionName,
                args,
                ...(value && { value })
            });
        } catch (e) {
            console.error(`Error executing ${functionName}:`, e);
        }
    };

    return (
        <>
            {/* Floating Settings Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-40 bg-binance-gold hover:bg-yellow-500 text-shared-black p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center border border-yellow-400 group cursor-pointer"
                title="Admin Control Panel"
            >
                <Settings className="w-6 h-6 animate-[spin_8s_linear_infinite] group-hover:scale-105" />
                <span className="max-w-0 overflow-hidden group-hover:max-w-[100px] group-hover:ml-2 font-space font-extrabold text-[10px] uppercase tracking-wider transition-all duration-300">
                    Admin Panel
                </span>
            </button>

            {/* Sidebar Control Drawer */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex justify-end">
                    {/* Overlay Backdrop */}
                    <div
                        onClick={() => setIsOpen(false)}
                        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                    />

                    {/* Drawer content */}
                    <div className="relative w-full max-w-lg h-full bg-slate-900 border-l border-white/10 text-white shadow-2xl flex flex-col z-10 overflow-hidden">
                            {/* Drawer Header */}
                            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-slate-950/80">
                                <div className="flex items-center gap-2">
                                    <Shield className="w-5 h-5 text-binance-gold" />
                                    <h2 className="font-space font-black text-md uppercase tracking-wider">
                                        Gateway Owner Panel
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Scrollable Dashboard Body */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
                                {isWrongNetwork && (
                                    <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex flex-col gap-3">
                                        <div className="flex items-center gap-2 text-red-400 font-sans font-bold text-xs uppercase">
                                            <AlertTriangle className="w-4.5 h-4.5" /> Wrong Network
                                        </div>
                                        <p className="text-[11px] text-gray-300 font-sans">
                                            You are connected to a wrong chain. Please switch to Binance Smart Chain Mainnet to manage your contract settings.
                                        </p>
                                        <button
                                            onClick={() => switchChain?.({ chainId: 56 })}
                                            className="bg-red-500 hover:bg-red-600 text-white font-space font-black text-[10px] py-2.5 rounded-lg uppercase tracking-wider transition-colors cursor-pointer"
                                        >
                                            Switch to BSC Mainnet
                                        </button>
                                    </div>
                                )}

                                {isTxPending && (
                                    <div className="bg-binance-gold/10 border border-binance-gold/30 rounded-xl p-4 flex items-center gap-3 animate-pulse">
                                        <div className="w-4 h-4 border-2 border-binance-gold border-t-transparent rounded-full animate-spin shrink-0" />
                                        <span className="text-xs font-semibold text-binance-gold font-sans">
                                            Transaction processing on BSC Network...
                                        </span>
                                    </div>
                                )}

                                {/* Card 1: Balance & Withdrawals */}
                                <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-5 space-y-4">
                                    <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                                        <ArrowRightLeft className="w-3.5 h-3.5" /> Contract Asset Balances
                                    </h3>
                                    
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-slate-950/60 rounded-xl p-3 border border-white/5 text-left">
                                            <span className="text-[10px] text-gray-400 font-bold font-sans">BNB BALANCE</span>
                                            <p className="text-lg font-space font-black text-binance-gold mt-1">
                                                {bnbBalance ? Number(formatEther(bnbBalance as bigint)).toFixed(4) : '0.00'} BNB
                                            </p>
                                        </div>
                                        <div className="bg-slate-950/60 rounded-xl p-3 border border-white/5 text-left">
                                            <span className="text-[10px] text-gray-400 font-bold font-sans">TOKEN BALANCE</span>
                                            <p className="text-lg font-space font-black text-usdt-green mt-1">
                                                {tokenBalance ? Number(formatEther(tokenBalance as bigint)).toLocaleString(undefined, {maximumFractionDigits: 2}) : '0.0'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2.5 pt-2">
                                        {/* Withdraw BNB */}
                                        <button
                                            onClick={() => triggerWrite('withdrawBNB', [])}
                                            disabled={!bnbBalance || bnbBalance === BigInt(0)}
                                            className="w-full bg-binance-gold hover:bg-yellow-500 disabled:bg-gray-700 disabled:text-gray-400 text-shared-black font-space font-black text-xs py-3 rounded-xl uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
                                        >
                                            <Download className="w-4 h-4" /> Withdraw All BNB
                                        </button>

                                        {/* Withdraw Main Token */}
                                        <div className="border-t border-white/5 pt-3 flex gap-2">
                                            <input
                                                type="number"
                                                placeholder="Amount of main token"
                                                value={withdrawTokenAmount}
                                                onChange={(e) => setWithdrawTokenAmount(e.target.value)}
                                                className="flex-1 bg-slate-950/80 border border-white/10 rounded-xl px-3 text-xs font-semibold text-white focus:outline-none focus:border-usdt-green"
                                            />
                                            <button
                                                onClick={() => triggerWrite('withdrawTokens', [parseEther(withdrawTokenAmount)])}
                                                disabled={!withdrawTokenAmount}
                                                className="bg-usdt-green hover:bg-emerald-500 disabled:bg-gray-700 text-shared-black font-space font-black text-xs px-4 py-3 rounded-xl uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
                                            >
                                                Withdraw
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Card 2: Paused State */}
                                <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-5 flex items-center justify-between">
                                    <div className="text-left">
                                        <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-gray-400">
                                            Operational State
                                        </h3>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className={`w-2.5 h-2.5 rounded-full ${isPaused ? 'bg-red-500' : 'bg-green-500 animate-pulse'}`} />
                                            <span className="font-space font-black text-xs uppercase tracking-widest">
                                                {isPaused ? 'Paused' : 'Active'}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => triggerWrite(isPaused ? 'unpause' : 'pause', [])}
                                        className={`font-space font-black text-xs px-4 py-3 rounded-xl uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer ${
                                            isPaused 
                                                ? 'bg-emerald-500 hover:bg-emerald-600 text-shared-black'
                                                : 'bg-red-500 hover:bg-red-600 text-white'
                                        }`}
                                    >
                                        {isPaused ? (
                                            <>
                                                <Play className="w-4 h-4" /> Unpause Contract
                                            </>
                                        ) : (
                                            <>
                                                <Pause className="w-4 h-4" /> Pause Contract
                                            </>
                                        )}
                                    </button>
                                </div>

                                {/* Card 3: Configure Parameters */}
                                <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-5 space-y-4 text-left">
                                    <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                                        <Settings className="w-3.5 h-3.5" /> Configure Parameters
                                    </h3>

                                    {/* Edit Token Address */}
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 font-sans uppercase">Token Contract Address</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={newTokenAddress}
                                                onChange={(e) => setNewTokenAddress(e.target.value)}
                                                className="flex-1 bg-slate-950/80 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-binance-gold"
                                            />
                                            <button
                                                onClick={() => triggerWrite('setTokenAddress', [newTokenAddress])}
                                                className="bg-white/10 hover:bg-white/20 text-white font-space font-bold text-[10px] px-3.5 py-2 rounded-xl uppercase tracking-widest transition-colors cursor-pointer"
                                            >
                                                Update
                                            </button>
                                        </div>
                                    </div>

                                    {/* Tokens Per BNB Rate */}
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 font-sans uppercase">Token rate (Per 1 BNB)</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="number"
                                                value={newRate}
                                                onChange={(e) => setNewRate(e.target.value)}
                                                className="flex-1 bg-slate-950/80 border border-white/10 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-binance-gold"
                                            />
                                            <button
                                                onClick={() => triggerWrite('setTokensPerBNB', [parseEther(newRate)])}
                                                className="bg-white/10 hover:bg-white/20 text-white font-space font-bold text-[10px] px-3.5 py-2 rounded-xl uppercase tracking-widest transition-colors cursor-pointer"
                                            >
                                                Update
                                            </button>
                                        </div>
                                    </div>

                                    {/* Claim Fee */}
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 font-sans uppercase">Giveaway Claim Fee (BNB)</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="number"
                                                step="0.0001"
                                                value={newClaimFee}
                                                onChange={(e) => setNewClaimFee(e.target.value)}
                                                className="flex-1 bg-slate-950/80 border border-white/10 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-binance-gold"
                                            />
                                            <button
                                                onClick={() => triggerWrite('setClaimFee', [parseEther(newClaimFee)])}
                                                className="bg-white/10 hover:bg-white/20 text-white font-space font-bold text-[10px] px-3.5 py-2 rounded-xl uppercase tracking-widest transition-colors cursor-pointer"
                                            >
                                                Update
                                            </button>
                                        </div>
                                    </div>

                                    {/* Claim Amount */}
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 font-sans uppercase">Claim Reward Amount (Tokens)</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="number"
                                                value={newClaimAmount}
                                                onChange={(e) => setNewClaimAmount(e.target.value)}
                                                className="flex-1 bg-slate-950/80 border border-white/10 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-binance-gold"
                                            />
                                            <button
                                                onClick={() => triggerWrite('setClaimAmount', [parseEther(newClaimAmount)])}
                                                className="bg-white/10 hover:bg-white/20 text-white font-space font-bold text-[10px] px-3.5 py-2 rounded-xl uppercase tracking-widest transition-colors cursor-pointer"
                                            >
                                                Update
                                            </button>
                                        </div>
                                    </div>

                                    {/* Referral Reward */}
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 font-sans uppercase">Referral Reward (Tokens)</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="number"
                                                value={newRefReward}
                                                onChange={(e) => setNewRefReward(e.target.value)}
                                                className="flex-1 bg-slate-950/80 border border-white/10 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-binance-gold"
                                            />
                                            <button
                                                onClick={() => triggerWrite('setReferralReward', [parseEther(newRefReward)])}
                                                className="bg-white/10 hover:bg-white/20 text-white font-space font-bold text-[10px] px-3.5 py-2 rounded-xl uppercase tracking-widest transition-colors cursor-pointer"
                                            >
                                                Update
                                            </button>
                                        </div>
                                    </div>

                                    {/* Max Buy Per Tx */}
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 font-sans uppercase">Max Buy Per Tx (BNB limit)</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="number"
                                                value={newMaxBuy}
                                                onChange={(e) => setNewMaxBuy(e.target.value)}
                                                className="flex-1 bg-slate-950/80 border border-white/10 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-binance-gold"
                                            />
                                            <button
                                                onClick={() => triggerWrite('setMaxBuyPerTx', [parseEther(newMaxBuy)])}
                                                className="bg-white/10 hover:bg-white/20 text-white font-space font-bold text-[10px] px-3.5 py-2 rounded-xl uppercase tracking-widest transition-colors cursor-pointer"
                                            >
                                                Update
                                            </button>
                                        </div>
                                    </div>

                                    {/* Treasury Wallet */}
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 font-sans uppercase">18% Protocol Fee Recipient Wallet</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={newTreasuryWallet}
                                                onChange={(e) => setNewTreasuryWallet(e.target.value)}
                                                className="flex-1 bg-slate-950/80 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-binance-gold"
                                            />
                                            <button
                                                onClick={() => triggerWrite('setTreasuryWallet', [newTreasuryWallet])}
                                                className="bg-white/10 hover:bg-white/20 text-white font-space font-bold text-[10px] px-3.5 py-2 rounded-xl uppercase tracking-widest transition-colors cursor-pointer"
                                            >
                                                Update
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Drawer Footer */}
                            <div className="p-4 bg-slate-950/90 border-t border-white/5 flex items-center justify-between text-xs text-gray-500">
                                <span className="font-mono text-[9px] uppercase tracking-wider">
                                    MemeCoinGateway 2.0
                                </span>
                                <span className="flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3 text-usdt-green" /> Secure Admin Mode
                                </span>
                            </div>
                    </div>
                </div>
            )}
        </>
    );
}
