import React from 'react';
import { motion } from 'framer-motion';
import { MdOutlineZoomOutMap, MdOutlineSecurity } from 'react-icons/md';
import { FaNetworkWired } from 'react-icons/fa';
import './Features.scss';

const features = [
    {
        icon: <MdOutlineZoomOutMap />,
        title: 'Scalability',
        description: 'Adopted by users to realize the extensive game.'
    },
    {
        icon: <MdOutlineSecurity />,
        title: 'Comprehensive',
        description: 'Provided as a fluid mechanism using traditional tools.'
    },
    {
        icon: <FaNetworkWired />,
        title: 'Connectivity',
        description: 'Connections will be able to instant information reliably & secure.'
    }
];

const Features: React.FC = () => {
    return (
        <section id="features" className="features-section">
            <div className="container">
                <div className="features-header">
                    <span className="features-subtitle">Future</span>
                    <h2>
                        Future Breakdown
                    </h2>
                    <p>
                        Simply realize the potential and make it your digital asset. Experience the future of financial freedom.
                    </p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="feature-card"
                        >
                            <div className="feature-icon">
                                {feature.icon}
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
