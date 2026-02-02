import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { getConfig } from '../services/api';
import '../styles/contact.css';

export default function Contact() {
  const [waNumber, setWaNumber] = useState('+1234567890');
  React.useEffect(() => {
    getConfig().then((r) => r.data?.whatsapp_number && setWaNumber(r.data.whatsapp_number)).catch(() => {});
  }, []);
  const waLink = `https://wa.me/${waNumber.replace(/\D/g, '')}?text=Hi%2C%20I'd%20like%20to%20get%20in%20touch%20with%20Abera.`;

  return (
    <>
      <Helmet>
        <title>Abera - Contact</title>
        <meta name="description" content="Contact Abera via WhatsApp. Inquiries about women's wear and availability." />
        <meta name="keywords" content="contact Abera, WhatsApp, women's wear" />
        <link rel="canonical" href={typeof window !== 'undefined' ? window.location.href : ''} />
      </Helmet>
      <div className="contact-page">
        <motion.section
          className="contact-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="contact-title">Contact Us</h1>
          <p className="contact-text">
            For inquiries about our pieces, availability, or orders, reach out via WhatsApp.
            We&apos;re happy to help you find the perfect piece.
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-wa-btn btn-purple"
            aria-label="Contact Abera on WhatsApp"
          >
            Contact via WhatsApp
          </a>
        </motion.section>
      </div>
    </>
  );
}
