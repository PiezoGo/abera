import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import '../styles/not-found.css';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Abera - Page Not Found</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="not-found-page">
        <motion.div
          className="not-found-inner"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="not-found-title">404</h1>
          <p className="not-found-text">The page you&apos;re looking for doesn&apos;t exist.</p>
          <Link to="/" className="not-found-link btn-purple">
            Return home
          </Link>
        </motion.div>
      </div>
    </>
  );
}
