import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import blockchainShape from '../assets/blockchain-shape-removebg-preview.png';
import './BlockchainFuture.scss';

const features = [
    {
        title: 'Connectivity and security',
        description: 'We use top-notch security for your digital assets. Our system is built to withstand attacks and ensure your funds are safe.'
    },
    {
        title: 'Secure Transaction',
        description: 'Every transaction is encrypted and verified on the blockchain. You can trust that your transfers are secure and immutable.'
    },
    {
        title: 'Blockchain Ecosystem Layer',
        description: 'Built on a robust layer-1 blockchain that ensures high speed and low fees for all your financial operations.'
    }
];

const BlockchainFuture: React.FC = () => {
    return (
        <section className="blockchain-future-section">
            <div className="container blockchain-container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="blockchain-image-wrapper"
                >
                    <img
                        src={blockchainShape}
                        alt="Blockchain Future"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="blockchain-content"
                >
                    <span className="blockchain-subtitle">Service</span>
                    <h2>
                        The Future Of Blockchain Technology
                    </h2>

                    <div className="features-list">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-item">
                                <div className="feature-icon">
                                    <FaCheckCircle />
                                </div>
                                <div className="feature-text">
                                    <h4>{feature.title}</h4>
                                    <p>{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BlockchainFuture;
