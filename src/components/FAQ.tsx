'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';

interface FAQItemData {
    question: string;
    answer: string;
}

export default function FAQ() {
    const faqs: FAQItemData[] = [
        {
            question: "Is this free?",
            answer: "Yes, participating in the giveaway, joining the Telegram channels, following on Twitter, and collecting promotional entries is completely free. However, when claiming your cryptographically secured drawing ticket on-chain, a minor gatekeeper fee of 0.008 BNB applies. This gas and smart contract fee is processed by the blockchain node network to prevent Sybil bot abuse and secure absolute pool transparency."
        },
        {
            question: "How do winners get paid?",
            answer: "All giveaway rewards are locked securely inside our audited BSC smart contract launchpool. Immediately upon draw finality, the smart contract's random generator automatically identifies the winning tickets and distributes the USDT prizes directly into the winners' connected Web3 wallets. There is no manual request or admin approval required."
        },
        {
            question: "When is the draw?",
            answer: "The current launchpool promotional drawing closes exactly at the conclusion of the ticking timer shown in the Hero Giveaway Card (Ends on June 30). The automated smart contract will execute the draw sequence instantly once the countdown hits zero, and the results will be posted immediately in the Winners Showcase."
        },
        {
            question: "Can I enter multiple times?",
            answer: "To ensure absolute democratic fairness across our community, each unique Web3 wallet address is cryptographically limited to a maximum of one registered drawing ticket in the smart contract. Attempting to submit multiple tickets from the same address will be automatically blocked by the smart contract validator."
        },
        {
            question: "How are winners selected?",
            answer: "Winners are drawn using a decentralized and mathematically provable selection algorithm written directly inside the BSC smart contract. The draw utilizes a verifiable random seed compiled from previous block hashes and connected validators, ensuring absolute, tamper-proof transparency."
        }
    ];

    return (
        <section id="faq" className="py-24 bg-shared-white relative z-10 text-shared-black select-none border-b border-shared-gray-200">
            {/* Soft Ambient Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
                <div className="w-[500px] h-[500px] rounded-full bg-usdt-green/5 blur-[80px]" />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-3xl">
                
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-xs uppercase font-space font-extrabold text-usdt-green tracking-widest bg-usdt-light border border-usdt-green/30 py-1.5 px-4 rounded-full mb-6 inline-block">
                        HAVE QUESTIONS?
                    </span>
                    <h2 className="font-space font-black text-4xl text-shared-black mb-4 uppercase">
                        FREQUENTLY ASKED <span className="text-usdt-green">QUESTIONS</span>
                    </h2>
                    <p className="font-sans text-shared-gray-600 text-base max-w-xl mx-auto leading-relaxed">
                        Everything you need to know about participating in the official collaborative BN-POOL × USD-T giveaway.
                    </p>
                </div>

                {/* Accordion List */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} faq={faq} index={index} />
                    ))}
                </div>

                <div className="flex justify-center mt-12">
                    <div className="flex items-center gap-2 text-xs font-bold text-shared-gray-600 bg-shared-gray-100 border border-shared-gray-200 py-3 px-6 rounded-2xl shadow-sm">
                        <ShieldCheck className="w-5 h-5 text-usdt-green" /> Smart Contract Audited & Fully Verified
                    </div>
                </div>
            </div>
        </section>
    );
}

function FAQItem({ faq, index }: { faq: FAQItemData; index: number }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.45 }}
            className="border border-shared-gray-200/80 rounded-2xl overflow-hidden bg-shared-white shadow-sm transition-all duration-300 hover:border-shared-gray-300 hover:shadow-md"
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full p-6 flex justify-between items-center text-left hover:bg-slate-50/50 transition-colors"
            >
                <div className="flex items-center gap-4 pr-4">
                    <HelpCircle className="w-5.5 h-5.5 text-usdt-green shrink-0" />
                    <span className="font-space font-bold text-base sm:text-lg text-shared-black">{faq.question}</span>
                </div>
                <ChevronDown className={`w-5 h-5 text-usdt-green shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                        <div className="p-6 pt-0 font-sans text-sm text-shared-gray-600 leading-relaxed border-t border-slate-100 bg-slate-50/20">
                            {faq.answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
