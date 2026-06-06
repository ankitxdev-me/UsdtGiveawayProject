'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Trophy, CheckCircle, ExternalLink, ShieldCheck } from 'lucide-react';

interface Winner {
    address: string;
    reward: string;
    date: string;
    tx: string;
    avatarBg: string;
    avatarSeed: string;
}

export default function WinnersShowcase() {
    const [searchQuery, setSearchQuery] = useState('');

    const winners: Winner[] = [
        { address: '0x9E3B4628f895Cd5645FeE183427f71787cDa95A6', reward: '5,000 USDT', date: 'Draw #23 - Jun 01', tx: '0x3a2c5...', avatarBg: 'bg-emerald-500', avatarSeed: 'U1' },
        { address: '0x8A725e6F28E25Cdf8E81F9856A9280dE4A28fE71', reward: '2,500 USDT', date: 'Draw #22 - May 31', tx: '0x4b78a...', avatarBg: 'bg-yellow-500', avatarSeed: 'U2' },
        { address: '0x5C216F928CDe8461F17849e7C6D9820fC10dEF9A', reward: '1,000 USDT', date: 'Draw #22 - May 31', tx: '0xf237c...', avatarBg: 'bg-indigo-500', avatarSeed: 'U3' },
        { address: '0x72A176B89871Cd3d55Fe9A3d3d810842f1fFB891', reward: '500 USDT', date: 'Draw #21 - May 30', tx: '0x1c88d...', avatarBg: 'bg-rose-500', avatarSeed: 'U4' },
        { address: '0x3F8278Cd6a894672e8E60812F98E23eCd71C8F7e', reward: '500 USDT', date: 'Draw #21 - May 30', tx: '0x9d54e...', avatarBg: 'bg-sky-500', avatarSeed: 'U5' },
        { address: '0x2B92E6F2eCdde5C8E8F59812A2780De4A2E7cE8f', reward: '500 USDT', date: 'Draw #20 - May 29', tx: '0x78f23...', avatarBg: 'bg-amber-600', avatarSeed: 'U6' },
    ];

    const filteredWinners = winners.filter((winner) =>
        winner.address.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const truncateAddress = (addr: string) => {
        return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
    };

    return (
        <section id="winners" className="py-24 bg-[#F8FFF9] relative z-10 text-shared-black select-none border-b border-shared-gray-200">
            {/* Soft Ambient Green Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
                <div className="w-[450px] h-[450px] rounded-full bg-usdt-green/5 blur-[90px]" />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-5xl">
                
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-xs uppercase font-space font-extrabold text-usdt-green tracking-widest bg-usdt-light border border-usdt-green/30 py-1.5 px-4 rounded-full mb-6 inline-block">
                        LAUNCHPOOL DISTRIBUTIONS
                    </span>
                    <h2 className="font-space font-black text-4xl text-shared-black mb-4 uppercase">
                        Recent Drawing <span className="text-usdt-green">Winners</span>
                    </h2>
                    <p className="font-sans text-shared-gray-600 text-base max-w-xl mx-auto leading-relaxed">
                        Absolute corporate transparency. Review daily winners selected by verified and provably fair smart contract audits.
                    </p>
                </div>

                {/* Filter and Search Bar */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-10 max-w-4xl mx-auto">
                    <div className="relative w-full sm:max-w-md">
                        <input
                            type="text"
                            placeholder="Search by winner address..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3.5 bg-shared-white border border-shared-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-usdt-green/20 focus:border-usdt-green text-shared-black placeholder-shared-gray-600/50 font-semibold shadow-sm transition-all text-sm"
                        />
                        <Search className="w-5 h-5 text-shared-gray-600/50 absolute left-4 top-1/2 transform -translate-y-1/2" />
                    </div>

                    <div className="flex gap-2 items-center text-xs font-bold text-shared-gray-600 bg-shared-white border border-shared-gray-200/80 py-2.5 px-4 rounded-full shadow-sm">
                        <ShieldCheck className="w-4.5 h-4.5 text-usdt-green" /> Smart Contract Verified
                    </div>
                </div>

                {/* Winners Grid: Spec background white, 24px border radius, custom avatar and wallet display */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto mt-6">
                    {filteredWinners.length > 0 ? (
                        filteredWinners.map((winner, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05, duration: 0.4 }}
                                className="bg-shared-white border border-shared-gray-200/80 rounded-[24px] p-6 flex flex-col justify-between shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 group relative overflow-hidden"
                            >
                                {/* Inner glow */}
                                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-tr from-usdt-green/5 to-transparent" />

                                <div className="flex items-center gap-4 text-left z-10 mb-6">
                                    {/* Web3 Avatar custom styled circle */}
                                    <div className={`w-12 h-12 rounded-full ${winner.avatarBg} text-shared-white flex items-center justify-center font-space font-black text-sm shadow-inner shrink-0 uppercase select-none`}>
                                        {winner.avatarSeed}
                                    </div>
                                    
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-space font-black text-shared-gray-600 uppercase tracking-wider">
                                            WINNER ADDRESS
                                        </span>
                                        <span className="font-mono text-sm font-bold text-shared-black mt-0.5">
                                            {truncateAddress(winner.address)}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-end justify-between border-t border-shared-gray-200/80 pt-5 z-10">
                                    <div className="flex flex-col text-left">
                                        <span className="text-[10px] font-space font-black text-shared-gray-600 uppercase tracking-wider mb-1">
                                            REWARD WON
                                        </span>
                                        <span className="text-2xl font-space font-black text-usdt-green tracking-tight">
                                            {winner.reward}
                                        </span>
                                    </div>

                                    <div className="flex flex-col items-end gap-2 text-right">
                                        <span className="inline-flex items-center gap-1 text-[9px] font-sans font-bold text-usdt-green bg-usdt-light py-1 px-2.5 rounded-full border border-usdt-green/20">
                                            <CheckCircle className="w-3 h-3" /> Paid Out
                                        </span>
                                        <a
                                            href={`https://testnet.bscscan.com/tx/${winner.tx}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-[10px] font-space font-black text-shared-gray-600 hover:text-usdt-green transition-colors uppercase tracking-wider border border-shared-gray-200/60 py-1.5 px-3 rounded-lg hover:border-usdt-green/45 hover:bg-slate-50"
                                        >
                                            Verify <ExternalLink className="w-3.5 h-3.5" />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-16 bg-shared-white border border-shared-gray-200 rounded-[24px] shadow-sm">
                            <span className="text-shared-gray-600 font-semibold text-md">No winning wallets match your search parameters.</span>
                        </div>
                    )}
                </div>

            </div>
        </section>
    );
}
