import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus } from 'react-icons/fa';

const faqs = [
    {
        question: "What is Web3 Finance?",
        answer: "Web3 Finance refers to decentralized financial services built on blockchain technology, allowing for peer-to-peer transactions without intermediaries."
    },
    {
        question: "How secure is the platform?",
        answer: "We use industry-leading encryption and security protocols to ensure your assets and data are always protected."
    },
    {
        question: "Can I access my wallet from anywhere?",
        answer: "Yes, our platform is accessible from any device with an internet connection, anywhere in the world."
    },
    {
        question: "What are the fees involved?",
        answer: "We strive to keep fees as low as possible. You only pay standard blockchain network fees for transactions."
    }
];

const FAQ: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faq" style={{ padding: '6rem 0', background: '#050505' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <span style={{
                        color: '#a3ff12',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        display: 'block',
                        marginBottom: '1rem'
                    }}>FAQ</span>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem' }}>
                        Get Answers To Common Questions
                    </h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {faqs.map((faq, index) => (
                        <div key={index} style={{
                            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                            paddingBottom: '1rem'
                        }}>
                            <button
                                onClick={() => toggleFAQ(index)}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    background: 'transparent',
                                    color: '#fff',
                                    fontSize: '1.1rem',
                                    fontWeight: '500',
                                    padding: '1rem 0',
                                    textAlign: 'left'
                                }}
                            >
                                {faq.question}
                                <span style={{ color: '#a3ff12' }}>
                                    {activeIndex === index ? <FaMinus /> : <FaPlus />}
                                </span>
                            </button>
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        style={{ overflow: 'hidden' }}
                                    >
                                        <p style={{
                                            color: '#a1a1a1',
                                            paddingBottom: '1rem',
                                            lineHeight: '1.6'
                                        }}>
                                            {faq.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
