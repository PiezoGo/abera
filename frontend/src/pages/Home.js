import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { getCategories, getProducts } from '../services/api';
import Carousel from '../components/Carousel';
import ProductCard from '../components/ProductCard';
import '../styles/home.css';

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    getCategories().then((r) => setCategories(r.data.results || r.data)).catch(() => setCategories([]));
    getProducts({ page_size: 5 }).then((r) => setFeatured(r.data.results || r.data || [])).catch(() => setFeatured([]));
  }, []);

  return (
    <>
      <Helmet>
        <title>Abera - Timeless Elegance in Women&apos;s Wear</title>
        <meta name="description" content="Abera brings unique, locally-sourced elegance. Discover one-of-a-kind dresses and women's wear." />
        <meta name="keywords" content="women's dresses, elegant wear, Abera, women's clothing" />
        <link rel="canonical" href={typeof window !== 'undefined' ? window.location.href : ''} />
        <meta property="og:title" content="Abera - Timeless Elegance in Women's Wear" />
        <meta property="og:description" content="Unique, locally-sourced women's wear. Dresses, tops, and elegant apparel." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Abera - Timeless Elegance" />
      </Helmet>
      <section className="hero bg-purple">
        <div className="hero-inner">
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Timeless Elegance in Women&apos;s Wear
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Unique pieces sourced with care. One-of-a-kind dresses and apparel.
          </motion.p>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="home-section">
          <h2 className="section-title">Featured</h2>
          <Carousel items={featured.slice(0, 5)} />
        </section>
      )}

      <section className="home-section">
        <h2 className="section-title">Shop by Category</h2>
        <motion.div
          className="category-grid"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.08 } },
            hidden: {},
          }}
        >
          {categories.map((cat) => (
            <motion.div key={cat.id} variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>
              <Link to={`/categories/${cat.slug}`} className="category-tile">
                <span className="category-tile-name">{cat.name}</span>
                {cat.product_count != null && (
                  <span className="category-tile-count">{cat.product_count} pieces</span>
                )}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
}
