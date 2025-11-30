import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.scss';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Features', href: '#features' },
        { name: 'Testimonial', href: '#testimonials' },
        { name: 'FAQ', href: '#faq' },
    ];

    return (
        <nav className="navbar-main">
            <div className="container navbar-container">
                {/* Logo */}
                <div className="navbar-logo">
                    <div className="logo-circle">N</div>
                    <span className="logo-text">NeoFi</span>
                </div>

                {/* Desktop Menu */}
                <ul className="desktop-menu">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a href={link.href}>
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Buttons */}
                <div className="desktop-buttons">
                    <button className="login-btn">Login</button>
                    <button className="wallet-btn">My Wallet</button>
                </div>

                {/* Mobile Toggle */}
                <div className="mobile-toggle" onClick={toggleMenu}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mobile-menu"
                >
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} onClick={toggleMenu}>
                            {link.name}
                        </a>
                    ))}
                    <div className="mobile-buttons">
                        <button className="login-btn">Login</button>
                        <button className="wallet-btn">My Wallet</button>
                    </div>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
