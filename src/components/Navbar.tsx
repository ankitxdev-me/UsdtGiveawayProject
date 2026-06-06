'use client';

import { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Menu, X, Landmark, Compass, Award, ShieldAlert, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'Giveaway', href: '#hero', icon: Compass },
        { name: 'Rewards', href: '#reward-tasks', icon: Award },
        { name: 'Winners', href: '#winners', icon: Landmark },
        { name: 'Rules', href: '#how-to-participate', icon: ShieldAlert },
        { name: 'FAQ', href: '#faq', icon: HelpCircle },
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 h-[90px] flex items-center ${
                scrolled
                    ? 'bg-binance-dark/95 backdrop-blur-md border-b border-shared-gray-600/10 shadow-lg shadow-black/20'
                    : 'bg-transparent'
            }`}
        >
            <div className="container mx-auto px-6 md:px-12 flex justify-between items-center w-full">
                {/* Joint Collaboration Logo */}
                <a href="#" className="flex items-center gap-3 group">
                    <div className="relative w-11 h-11 shrink-0">
                        {/* Binance Gold Diamond Ring */}
                        <div className="absolute -left-1 top-0 w-8 h-8 rounded-lg bg-gradient-to-br from-binance-gold to-yellow-600 flex items-center justify-center shadow-lg transform -rotate-12 transition-transform duration-300 group-hover:rotate-12 z-20">
                            <span className="text-shared-black font-black text-lg select-none">B</span>
                        </div>
                        {/* USDT Green Circular Ring */}
                        <div className="absolute -right-1 bottom-0 w-8 h-8 rounded-full bg-gradient-to-br from-usdt-green to-usdt-dark-green flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105 z-10 border border-shared-white/20">
                            <span className="text-shared-white font-extrabold text-sm select-none">₮</span>
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                            <span className="font-space font-extrabold text-base md:text-lg text-shared-white tracking-tight uppercase leading-none">
                                BN-POOL <span className="text-binance-gold">×</span> <span className="text-usdt-green">USDT</span>
                            </span>
                        </div>
                        <span className="text-[9px] text-shared-gray-600 font-bold tracking-widest uppercase mt-1">
                            OFFICIAL JOINT GIVEAWAY
                        </span>
                    </div>
                </a>

                {/* Center Navigation Links (Desktop) */}
                <nav className="hidden md:flex gap-8 items-center">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-shared-gray-200 hover:text-binance-gold font-sans font-bold text-xs tracking-wider uppercase transition-colors duration-200"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Right Side Connect Button (Custom Styling) */}
                <div className="hidden md:block">
                    <ConnectButton.Custom>
                        {({
                            account,
                            chain,
                            openAccountModal,
                            openChainModal,
                            openConnectModal,
                            authenticationStatus,
                            mounted,
                        }) => {
                            const ready = mounted && authenticationStatus !== 'loading';
                            const connected =
                                ready &&
                                account &&
                                chain &&
                                (!authenticationStatus || authenticationStatus === 'authenticated');

                            return (
                                <div
                                    {...(!ready && {
                                        'aria-hidden': true,
                                        'style': {
                                            opacity: 0,
                                            pointerEvents: 'none',
                                            userSelect: 'none',
                                        },
                                    })}
                                >
                                    {(() => {
                                        if (!connected) {
                                            return (
                                                <button
                                                    onClick={openConnectModal}
                                                    type="button"
                                                    className="bg-binance-gold hover:bg-yellow-500 text-shared-black font-space font-extrabold px-6 py-3 rounded-full text-xs premium-btn border border-yellow-400 shadow-md uppercase tracking-wider active:scale-95"
                                                >
                                                    Connect Wallet
                                                </button>
                                            );
                                        }

                                        if (chain.unsupported) {
                                            return (
                                                <button
                                                    onClick={openChainModal}
                                                    type="button"
                                                    className="bg-red-500 hover:bg-red-600 text-shared-white font-space font-extrabold px-6 py-3 rounded-full text-xs premium-btn shadow-md uppercase tracking-wider active:scale-95"
                                                >
                                                    Wrong Network
                                                </button>
                                            );
                                        }

                                        return (
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={openChainModal}
                                                    className="hidden lg:flex items-center gap-1.5 bg-binance-dark border border-shared-gray-600/30 hover:border-binance-gold/50 text-shared-white px-4 py-2.5 rounded-full text-[10px] font-bold font-sans transition-all duration-200"
                                                    type="button"
                                                >
                                                    {chain.hasIcon && (
                                                        <div
                                                            style={{
                                                                background: chain.iconBackground,
                                                                width: 14,
                                                                height: 14,
                                                                borderRadius: 999,
                                                                overflow: 'hidden',
                                                                marginRight: 4,
                                                            }}
                                                        >
                                                            {chain.iconUrl && (
                                                                <img
                                                                    alt={chain.name ?? 'Chain icon'}
                                                                    src={chain.iconUrl}
                                                                    style={{ width: 14, height: 14 }}
                                                                />
                                                            )}
                                                        </div>
                                                    )}
                                                    {chain.name}
                                                </button>

                                                <button
                                                    onClick={openAccountModal}
                                                    type="button"
                                                    className="bg-binance-gold hover:bg-yellow-500 text-shared-black font-space font-extrabold px-5 py-2.5 rounded-full text-xs premium-btn border border-yellow-400 shadow-md flex items-center gap-2 uppercase tracking-wider active:scale-95"
                                                >
                                                    {account.displayName}
                                                    <span className="text-xs bg-shared-black/10 px-2 py-0.5 rounded-full font-bold">
                                                        {account.displayBalance
                                                            ? `(${account.displayBalance.substring(0, 5)})`
                                                            : ''}
                                                    </span>
                                                </button>
                                            </div>
                                        );
                                    })()}
                                </div>
                            );
                        }}
                    </ConnectButton.Custom>
                </div>

                {/* Mobile Menu Toggle Button */}
                <button
                    className="md:hidden text-shared-white p-2 hover:bg-shared-white/5 rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Navigation Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="absolute top-[90px] left-0 w-full bg-binance-dark border-b border-shared-gray-600/10 shadow-2xl overflow-hidden md:hidden z-50"
                    >
                        <nav className="flex flex-col p-6 gap-4">
                            {links.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="flex items-center gap-3 text-shared-gray-200 hover:text-binance-gold font-sans font-bold text-sm py-3 border-b border-shared-gray-600/5 transition-colors duration-200 uppercase tracking-wider"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <link.icon className="w-5 h-5 text-binance-gold shrink-0" />
                                    <span>{link.name}</span>
                                </a>
                            ))}
                            <div className="mt-4 flex justify-center">
                                <ConnectButton.Custom>
                                    {({
                                        account,
                                        chain,
                                        openAccountModal,
                                        openChainModal,
                                        openConnectModal,
                                        authenticationStatus,
                                        mounted,
                                    }) => {
                                        const ready = mounted && authenticationStatus !== 'loading';
                                        const connected =
                                            ready &&
                                            account &&
                                            chain &&
                                            (!authenticationStatus || authenticationStatus === 'authenticated');

                                        if (!connected) {
                                            return (
                                                <button
                                                    onClick={openConnectModal}
                                                    type="button"
                                                    className="w-full bg-binance-gold hover:bg-yellow-500 text-shared-black font-space font-extrabold py-3 rounded-full text-sm border border-yellow-400 shadow-md uppercase tracking-wider"
                                                >
                                                    Connect Wallet
                                                </button>
                                            );
                                        }

                                        if (chain.unsupported) {
                                            return (
                                                <button
                                                    onClick={openChainModal}
                                                    type="button"
                                                    className="w-full bg-red-500 hover:bg-red-600 text-shared-white font-space font-extrabold py-3 rounded-full text-sm shadow-md uppercase tracking-wider"
                                                >
                                                    Wrong Network
                                                </button>
                                            );
                                        }

                                        return (
                                            <div className="flex flex-col gap-3 w-full">
                                                <button
                                                    onClick={openChainModal}
                                                    className="w-full bg-binance-dark border border-shared-gray-600/30 hover:border-binance-gold/50 text-shared-white py-3 rounded-full text-xs font-bold font-sans text-center transition-all duration-200"
                                                    type="button"
                                                >
                                                    {chain.name}
                                                </button>

                                                <button
                                                    onClick={openAccountModal}
                                                    type="button"
                                                    className="w-full bg-binance-gold hover:bg-yellow-500 text-shared-black font-space font-extrabold py-3 rounded-full text-sm border border-yellow-400 shadow-md flex items-center justify-center gap-2 uppercase tracking-wider"
                                                >
                                                    {account.displayName}
                                                </button>
                                            </div>
                                        );
                                    }}
                                </ConnectButton.Custom>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
