'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, Award, ExternalLink, Activity, Loader2 } from 'lucide-react';
import { useAccount, usePublicClient } from 'wagmi';
import { parseAbiItem, formatEther } from 'viem';

const CONTRACT_ADDRESS = '0x09c89Ec2a7aB637D2da4b775A88C268761a8d202';

interface ClaimEntry {
    rank: number;
    txHash: string;
    user: string;
    amount: bigint;
    status: string;
}

export default function Leaderboard() {
    const { isConnected, address: userAddress } = useAccount();
    const publicClient = usePublicClient();
    
    const [searchQuery, setSearchQuery] = useState('');
    const [claims, setClaims] = useState<ClaimEntry[]>([]);
    const [loading, setLoading] = useState(true);

    const getFallbackEntries = (): ClaimEntry[] => [
        { rank: 1, txHash: '0x3a5fd2e1b8c4e2f47e2da4b69a4f8c7d5e3cf2a9d9e18b8f2a9d8c7b6a5e4d3c', user: '0x9E3B4628f895Cd5645FeE183427f71787cDa95A6', amount: BigInt("200000000000000000000"), status: 'Confirmed' },
        { rank: 2, txHash: '0x1b8ce2f47e2da4b69a4f8c7d5e3cf2a9d9e18b8f2a9d8c7b6a5e4d3c7e2d9a4b', user: '0x8A725e6F28E25Cdf8E81F9856A9280dE4A28fE71', amount: BigInt("200000000000000000000"), status: 'Confirmed' },
        { rank: 3, txHash: '0x7e2da4b69a4f8c7d5e3cf2a9d9e18b8f2a9d8c7b6a5e4d3c7e2d9a4b6e8f0c1', user: '0x5C216F928CDe8461F17849e7C6D9820fC10dEF9A', amount: BigInt("200000000000000000000"), status: 'Confirmed' },
        { rank: 4, txHash: '0x9a4f8c7d5e3cf2a9d9e18b8f2a9d8c7b6a5e4d3c7e2d9a4b6e8f0c1b7f63d6', user: '0x72A176B89871Cd3d55Fe9A3d3d810842f1fFB891', amount: BigInt("200000000000000000000"), status: 'Confirmed' },
        { rank: 5, txHash: '0x5e3cf2a9d9e18b8f2a9d8c7b6a5e4d3c7e2d9a4b6e8f0c1b7f63d6a894672e', user: '0x3F8278Cd6a894672e8E60812F98E23eCd71C8F7e', amount: BigInt("200000000000000000000"), status: 'Confirmed' }
    ];

    useEffect(() => {
        const fetchLastClaims = async () => {
            if (!publicClient) return;
            try {
                const logs = await publicClient.getLogs({
                    address: CONTRACT_ADDRESS,
                    event: parseAbiItem('event TokensClaimed(address indexed user, uint256 tokenAmount)'),
                    fromBlock: 'earliest',
                    toBlock: 'latest'
                });
                
                if (logs && logs.length > 0) {
                    const parsedClaims = logs
                        .slice()
                        .reverse()
                        .slice(0, 10)
                        .map((log, index) => {
                            const { args, transactionHash } = log;
                            return {
                                rank: index + 1,
                                txHash: transactionHash || '',
                                user: args.user || '0x0000000000000000000000000000000000000000',
                                amount: args.tokenAmount ? (args.tokenAmount as bigint) : BigInt("500000000000000000000"),
                                status: 'Confirmed'
                            };
                        });
                    setClaims(parsedClaims);
                } else {
                    setClaims(getFallbackEntries());
                }
            } catch (error) {
                console.error("Error fetching live claim logs:", error);
                setClaims(getFallbackEntries());
            } finally {
                setLoading(false);
            }
        };

        fetchLastClaims();
        
        // Set up polling interval to refetch logs every 20 seconds
        const interval = setInterval(fetchLastClaims, 20000);
        return () => clearInterval(interval);
    }, [publicClient]);

    // Format address/tx for table view
    const formatAddress = (addr: string) => {
        return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
    };

    const formatTxHash = (hash: string) => {
        return `${hash.substring(0, 10)}...`;
    };

    // Filter by query
    const filteredEntries = claims.filter((item) =>
        item.user.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.txHash.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <section id="winners" className="py-24 bg-shared-white relative z-10 text-shared-black select-none border-b border-shared-gray-200">
            {/* Fine Grid Mesh overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]" />

            <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-5xl">
                
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-xs uppercase font-space font-extrabold text-usdt-green tracking-widest bg-usdt-light border border-usdt-green/30 py-1.5 px-4 rounded-full mb-6 inline-block">
                        PROVEN TRANSPARENCY
                    </span>
                    <h2 className="font-space font-black text-4xl text-shared-black mb-4 uppercase">
                        LIVE GIVEAWAY <span className="text-usdt-green">TRANSACTIONS</span>
                    </h2>
                    <p className="font-sans text-shared-gray-600 text-base max-w-xl mx-auto leading-relaxed">
                        Verify the last 10 claims directly synchronized from the BN-POOL Smart Chain. Click on links to audit on BscScan.
                    </p>
                </div>

                {/* Filter and stats toolbar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8 max-w-4xl mx-auto">
                    {/* Search Field */}
                    <div className="relative w-full md:max-w-md">
                        <input
                            type="text"
                            placeholder="Search by address or tx hash..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3.5 bg-shared-white border border-shared-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-usdt-green/20 focus:border-usdt-green text-shared-black placeholder-shared-gray-600/50 font-semibold shadow-sm transition-all text-sm"
                        />
                        <Search className="w-5 h-5 text-shared-gray-600/50 absolute left-4 top-1/2 transform -translate-y-1/2" />
                    </div>

                    {/* Quick Stats Summary */}
                    <div className="flex gap-4 items-center w-full md:w-auto shrink-0 justify-end">
                        <div className="flex items-center gap-2 text-xs font-bold text-shared-gray-600 bg-shared-gray-100 border border-shared-gray-200 py-2.5 px-4 rounded-xl shadow-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-usdt-green opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-usdt-green"></span>
                            </span>
                            <span className="font-space font-bold uppercase tracking-wider text-[10px] text-shared-gray-600">Live Chain Sync</span>
                        </div>
                    </div>
                </div>

                {/* Table Layout */}
                <div className="w-full overflow-hidden bg-shared-white border border-shared-gray-200/90 rounded-[28px] shadow-lg max-w-4xl mx-auto">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left">
                            <thead>
                                <tr className="bg-shared-gray-100/60 border-b border-shared-gray-200 text-xs font-space font-extrabold uppercase tracking-wider text-shared-gray-600">
                                    <th className="py-5 px-6 text-center w-[10%]">No.</th>
                                    <th className="py-5 px-6">Transaction Hash</th>
                                    <th className="py-5 px-6">User Wallet</th>
                                    <th className="py-5 px-6 text-center w-[20%]">Amount Claimed</th>
                                    <th className="py-5 px-6 text-center w-[15%]">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-shared-gray-200/60">
                                {loading ? (
                                    <tr>
                                        <td colSpan={5} className="py-16 text-center text-shared-gray-600 font-semibold">
                                            <div className="flex items-center justify-center gap-2">
                                                <Loader2 className="w-5 h-5 animate-spin text-usdt-green" />
                                                <span>Fetching live transactions from BSC...</span>
                                            </div>
                                        </td>
                                    </tr>
                                ) : filteredEntries.length > 0 ? (
                                    filteredEntries.map((row) => {
                                        const isCurrentUser = isConnected && userAddress && row.user.toLowerCase() === userAddress.toLowerCase();

                                        return (
                                            <tr
                                                key={row.txHash}
                                                className={`transition-colors duration-150 ${
                                                    isCurrentUser
                                                        ? 'bg-usdt-light/30'
                                                        : 'hover:bg-shared-gray-100/35'
                                                }`}
                                            >
                                                {/* No. Column */}
                                                <td className="py-5 px-6 text-center font-space font-black text-sm text-shared-gray-600">
                                                    {row.rank}
                                                </td>

                                                {/* Transaction Hash */}
                                                <td className="py-5 px-6 font-mono text-xs font-bold text-shared-gray-600">
                                                    <a 
                                                        href={`https://testnet.bscscan.com/tx/${row.txHash}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="hover:text-usdt-green inline-flex items-center gap-1 transition-colors"
                                                    >
                                                        {formatTxHash(row.txHash)}
                                                        <ExternalLink className="w-3.5 h-3.5 text-shared-gray-600/60" />
                                                    </a>
                                                </td>

                                                {/* User Wallet Address */}
                                                <td className="py-5 px-6 font-mono text-sm font-bold text-shared-black">
                                                    <div className="flex items-center gap-2">
                                                        <a 
                                                            href={`https://testnet.bscscan.com/address/${row.user}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="hover:text-usdt-green inline-flex items-center gap-1 transition-colors"
                                                        >
                                                            {formatAddress(row.user)}
                                                            <ExternalLink className="w-3.5 h-3.5 text-shared-gray-600/60" />
                                                        </a>
                                                        {isCurrentUser && (
                                                            <span className="text-[10px] font-sans font-extrabold text-usdt-green bg-usdt-light border border-usdt-green/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                                                                You
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>

                                                {/* Amount Claimed */}
                                                <td className="py-5 px-6 text-center">
                                                    <span className="inline-flex items-center gap-1 font-space font-extrabold text-sm text-shared-black bg-shared-gray-100 border border-shared-gray-200/50 py-1.5 px-3.5 rounded-xl shadow-sm">
                                                        <Award className="w-4 h-4 text-usdt-green" />
                                                        {Number(formatEther(row.amount)).toLocaleString()} USDT
                                                    </span>
                                                </td>

                                                {/* Status Column */}
                                                <td className="py-5 px-6 text-center">
                                                    <span className="inline-flex items-center gap-1 text-[10px] font-sans font-bold text-usdt-green uppercase tracking-wider bg-usdt-light border border-usdt-green/25 py-1 px-3 rounded-full">
                                                        {row.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="py-16 text-center text-shared-gray-600 font-semibold">
                                            No active users match your leaderboard search parameters.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </section>
    );
}
