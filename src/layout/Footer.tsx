import React from 'react';
import { FaYoutube, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import './styles/Footer.css'

const Footer: React.FC = () => {
    return (
        <footer className="footer-container">
            <div className="social-links">
                <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                    <FaYoutube />
                </a>
                <a href="https://www.instagram.com/pdrobaffa__" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <FaInstagram />
                </a>
                <a href="https://wa.me/5511946819306" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                    <FaWhatsapp />
                </a>
            </div>
            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} Pedro. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}

export default Footer;