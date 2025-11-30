import React from 'react';
import { motion } from 'framer-motion';
import './CTA.scss';

const CTA: React.FC = () => {
    return (
        <section className="cta-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="cta-content"
                >
                    <span className="cta-subtitle">New Release</span>
                    <h2>
                        Enhance Your Design Workflow<br />
                        With Seamless Landing Pages
                    </h2>
                    <p className="cta-description">
                        Level up your potential by streamlining your workflow with our comprehensive tools and security.
                    </p>
                    <button className="cta-button">
                        Get Started
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
