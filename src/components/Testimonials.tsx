import React from 'react';
import { motion } from 'framer-motion';
import './Testimonials.scss';

const testimonials = [
    {
        text: "The best platform I've ever used. Simple, fast, and secure. I highly recommend it to anyone looking for a reliable Web3 solution.",
        name: "Sarah Jenkins",
        role: "Crypto Trader"
    },
    {
        text: "Incredible user experience. The design is stunning and the features are exactly what I needed. 10/10 would recommend.",
        name: "Michael Chen",
        role: "Developer"
    },
    {
        text: "Support is amazing and the platform is very intuitive. I've been using it for months and haven't had a single issue.",
        name: "Jessica Lee",
        role: "Investor"
    }
];

const Testimonials: React.FC = () => {
    return (
        <section id="testimonials" className="testimonials-section">
            <div className="container">
                <div className="testimonials-header">
                    <span className="testimonials-subtitle">Testimonial</span>
                    <h2>
                        Trusted By Innovators
                    </h2>
                    <p>
                        Join thousands of satisfied users who trust us with their financial future.
                    </p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="testimonial-card"
                        >
                            <p className="testimonial-text">"{item.text}"</p>
                            <div className="testimonial-author">
                                <div className="author-avatar" />
                                <div className="author-info">
                                    <h4>{item.name}</h4>
                                    <span>{item.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
