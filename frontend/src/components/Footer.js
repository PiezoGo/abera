import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getConfig } from '../services/api';
import '../styles/footer.css';

export default function Footer() {
  const [whatsapp, setWhatsapp] = useState('+1234567890');
  useEffect(() => {
    getConfig().then((r) => r.data?.whatsapp_number && setWhatsapp(r.data.whatsapp_number)).catch(() => {});
  }, []);
  const waLink = `https://wa.me/${whatsapp.replace(/\D/g, '')}?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20Abera%20products.`;

  return (
    <footer className="footer bg-purple text-white" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo text-white">Abera</Link>
          <p className="footer-tagline">Timeless elegance in women&apos;s wear.</p>
        </div>
        <div className="footer-links">
          <Link to="/about" className="text-white">About</Link>
          <Link to="/contact" className="text-white">Contact</Link>
          <Link to="/faq" className="text-white">FAQ</Link>
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="text-white" aria-label="Contact via WhatsApp">
            WhatsApp
          </a>
        </div>
      </div>
      <div className="footer-copy">
        &copy; {new Date().getFullYear()} Abera. All rights reserved.
      </div>
    </footer>
  );
}
