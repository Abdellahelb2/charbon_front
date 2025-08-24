import React from 'react';
import { Link } from "react-router-dom";
import './Footer.css';

export default function Footer() {
    return (
        <footer className="coal-footer">
            <div className="container footer-container">
                <div className="footer-left">
                    <p>&copy; {new Date().getFullYear()} Coal-Trace. All rights reserved.</p>
                </div>

                <div className="footer-center">
                    <nav className="footer-nav">
                        <Link to="/" className="footer-link">About Us</Link>
                        <Link to="/" className="footer-link">Contact</Link>
                        <Link to="/" className="footer-link">Privacy Policy</Link>
                    </nav>
                </div>

                <div className="footer-right">
                    <p>Follow us:</p>
                    <div className="social-icons">

                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-link">Twitter</a>

                    </div>
                </div>
            </div>
        </footer>
    );
}
