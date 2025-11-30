import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay } from 'react-icons/fa';
import heroShape from '../assets/hero-shape-removebg-preview.png';
import './Hero.scss';

const Hero: React.FC = () => {
    return (
        <section className="hero-section">
            {/* Background Glow */}
            <div className="hero-bg-glow" />

            <div className="container hero-container">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-content"
                >
                    <div className="new-release-badge">
                        ● New Release
                    </div>
                    <h1>
                        Revolutionizing<br />
                        Web3 Finance
                    </h1>
                    <p>
                        Secure, scalable, and decentralized solutions for your digital assets. Experience the future of financial freedom.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn-primary">
                            Get Started
                        </button>
                        <button className="btn-secondary">
                            <FaPlay style={{ fontSize: '0.8rem' }} /> Watch Video
                        </button>
                    </div>
                </motion.div>

                {/* Image Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hero-image"
                >
                    <motion.img
                        src={heroShape}
                        alt="Abstract 3D Shape"
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 5, 0]
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
