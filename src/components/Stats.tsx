import React from 'react';
import { motion } from 'framer-motion';
import './Stats.scss';

const stats = [
    { value: '2M+', label: 'Users' },
    { value: '500k+', label: 'Transactions' },
    { value: '35+', label: 'Countries' },
];

const Stats: React.FC = () => {
    return (
        <section className="stats-section">
            <div className="container stats-container">
                <span className="stats-subtitle">Product</span>
                <h2>
                    Completely Leverage Product
                </h2>
                <p>
                    Making the most of the product features. We are delivering improvements continuously and focus on bringing value to our users.
                </p>

                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="stat-item"
                        >
                            <div className="stat-value">
                                {stat.value}
                            </div>
                            <div className="stat-label">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
