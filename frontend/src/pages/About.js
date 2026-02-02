import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import '../styles/about.css';

export default function About() {
  return (
    <>
      <Helmet>
        <title>Abera - About Us</title>
        <meta name="description" content="Abera brings unique, locally-sourced elegance. Our story and commitment to one-of-a-kind women's wear." />
        <meta name="keywords" content="Abera, about, women's wear, locally sourced, elegant" />
        <link rel="canonical" href={typeof window !== 'undefined' ? window.location.href : ''} />
      </Helmet>
      <div className="about-page">
        <motion.section
          className="about-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="about-title">About Abera</h1>
          <p className="about-lead">
            Abera brings unique, locally-sourced elegance to women&apos;s wear.
          </p>
          <p className="about-text">
            We are a small-scale operation dedicated to curating one-of-a-kind dresses and
            apparel from local markets. Each piece is selected for its quality, character, and
            timeless style—so you can wear something that feels both special and personal.
          </p>
          <p className="about-text">
            No mass production, no duplicates. Just carefully chosen pieces that reflect a
            royal, refined aesthetic and a commitment to sustainable, thoughtful fashion.
          </p>
        </motion.section>
      </div>
    </>
  );
}
