import React from 'react';
import { FaTwitter, FaDiscord, FaTelegram, FaArrowUp } from 'react-icons/fa';
import './Footer.scss';

const Footer: React.FC = () => {
    return (
        <footer className="footer-main">
            <div className="container">
                <div className="footer-content">
                    {/* Brand */}
                    <div className="footer-brand">
                        <div className="brand-logo">
                            <div className="logo-circle">N</div>
                            <span className="logo-text">NeoFi</span>
                        </div>
                        <p className="brand-description">
                            Join our community to stay updated with the latest trends and features.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="footer-links">
                        <div className="footer-link-group">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><a href="#">Home</a></li>
                                <li><a href="#">Features</a></li>
                                <li><a href="#">Testimonial</a></li>
                                <li><a href="#">Process</a></li>
                            </ul>
                        </div>
                        <div className="footer-link-group">
                            <h4>Help</h4>
                            <ul>
                                <li><a href="#">Help Center</a></li>
                                <li><a href="#">Terms</a></li>
                                <li><a href="#">Privacy</a></li>
                            </ul>
                        </div>
                        <div className="footer-link-group">
                            <h4>Social Media</h4>
                            <ul>
                                <li><a href="#"><FaTwitter /> Twitter</a></li>
                                <li><a href="#"><FaDiscord /> Discord</a></li>
                                <li><a href="#"><FaTelegram /> Telegram</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="footer-newsletter">
                        <h4>Subscribe to our newsletter</h4>
                        <div className="newsletter-input-group">
                            <input type="email" placeholder="Your email address" />
                            <button><FaArrowUp /></button>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2024 NeoFi. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
