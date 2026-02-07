"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * FAQ Section
 * Frequently asked questions with accordion component
 */
const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "How do I purchase artwork?",
            answer: "Browse our collection, select your favorite piece, and add it to your cart. Complete the secure checkout process, and we'll handle the rest. You'll receive order confirmation and tracking information via email."
        },
        {
            question: "What payment methods do you accept?",
            answer: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and bank transfers. All transactions are secured with industry-standard encryption."
        },
        {
            question: "How is the artwork shipped?",
            answer: "All artworks are professionally packaged with protective materials to ensure safe delivery. We use trusted shipping partners and provide full insurance coverage. Shipping times vary by location, typically 5-10 business days."
        },
        {
            question: "Can I return or exchange artwork?",
            answer: "Yes! We offer a 30-day return policy. If you're not completely satisfied with your purchase, you can return it for a full refund or exchange. The artwork must be in its original condition."
        },
        {
            question: "Are the artworks authentic?",
            answer: "Absolutely. Every piece comes with a certificate of authenticity from the artist. We work directly with verified artists and galleries to ensure the legitimacy of all artworks."
        },
        {
            question: "Do you offer custom commissions?",
            answer: "Yes! Visit our Custom Orders page to submit a request. Our artists can create personalized pieces based on your specifications, including size, theme, colors, and style preferences."
        },
        {
            question: "How do I care for my artwork?",
            answer: "Keep artwork away from direct sunlight and moisture. Dust gently with a soft, dry cloth. For specific care instructions based on the medium, refer to the care guide included with your purchase."
        },
        {
            question: "Do you ship internationally?",
            answer: "Yes, we ship worldwide! International shipping costs and delivery times vary by destination. Customs duties and taxes may apply and are the responsibility of the buyer."
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="py-20 px-6 bg-[#FAF7F2]">
            <div className="max-w-4xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <motion.p
                        className="text-[#C2A875] text-xs font-bold tracking-widest uppercase mb-2"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Got Questions?
                    </motion.p>

                    <motion.h2
                        className="text-3xl md:text-4xl font-serif font-bold text-[#2E2E2E]"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Frequently Asked <span className="text-[#C2A875]">Questions</span>
                    </motion.h2>
                </div>

                {/* FAQ Accordion */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="bg-white rounded-xl overflow-hidden border border-[#EAE4DA]"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                        >
                            {/* Question */}
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-[#FAF7F2] transition-colors"
                            >
                                <span className="font-serif font-bold text-[#2E2E2E] pr-4">
                                    {faq.question}
                                </span>
                                <motion.div
                                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ChevronDown size={20} className="text-[#C2A875] flex-shrink-0" />
                                </motion.div>
                            </button>

                            {/* Answer */}
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 text-[#6B6B6B] leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {/* Contact CTA */}
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <p className="text-[#6B6B6B] mb-4">
                        Still have questions? We're here to help!
                    </p>
                    <button className="px-8 py-3 border-2 border-[#C2A875] text-[#C2A875] rounded-full font-semibold hover:bg-[#C2A875] hover:text-white transition-all">
                        Contact Support
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default FAQ;
