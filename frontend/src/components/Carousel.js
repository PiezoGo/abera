import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import LazyLoad from 'react-lazyload';
import '../styles/carousel.css';

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 320 : -320, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir < 0 ? 320 : -320, opacity: 0 }),
};

export default function Carousel({ items = [], intervalMs = 5000 }) {
  const [[page, direction], setPage] = useState([0, 0]);
  const total = Math.max(1, items.length);

  useEffect(() => {
    if (total <= 1) return;
    const t = setInterval(() => {
      setPage((p) => [p[0] + 1, 1]);
    }, intervalMs);
    return () => clearInterval(t);
  }, [total, intervalMs]);

  const index = total ? (page % total + total) % total : 0;
  const current = items[index];

  const goTo = (i, dir) => {
    setPage([i, dir]);
  };

  if (!items.length) return null;

  return (
    <section className="carousel" aria-label="Featured products">
      <div className="carousel-track">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4 }}
            className="carousel-slide"
          >
            {current && (
              <Link to={`/products/${current.slug}`} className="carousel-slide-link">
                <LazyLoad height={320}>
                  <div className="carousel-slide-image-wrap">
                    {current.image_url ? (
                      <img
                        src={current.image_url}
                        alt={`Royal elegant ${current.name} from Abera`}
                        className="carousel-slide-image"
                      />
                    ) : (
                      <div className="carousel-slide-placeholder">Abera</div>
                    )}
                  </div>
                </LazyLoad>
                <div className="carousel-slide-caption">
                  <h2 className="carousel-slide-title">{current.name}</h2>
                  <p className="carousel-slide-price">${Number(current.effective_price ?? current.price).toFixed(2)}</p>
                </div>
              </Link>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      {items.length > 1 && (
        <div className="carousel-dots" role="tablist" aria-label="Carousel slides">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}`}
              className={`carousel-dot ${i === index ? 'active' : ''}`}
              onClick={() => goTo(i, i > index ? 1 : -1)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
