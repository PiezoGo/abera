import React from 'react';
import { Link } from 'react-router-dom';
import LazyLoad from 'react-lazyload';
import { motion } from 'framer-motion';
import { getConfig } from '../services/api';
import '../styles/product-card.css';

export default function ProductCard({ product }) {
  const [waNumber, setWaNumber] = React.useState('+1234567890');
  React.useEffect(() => {
    getConfig().then((r) => r.data?.whatsapp_number && setWaNumber(r.data.whatsapp_number)).catch(() => {});
  }, []);

  const price = product.effective_price ?? product.price;
  const originalPrice = product.price;
  const hasDiscount = product.is_discounted && Number(price) < Number(originalPrice);
  const num = waNumber.replace(/\D/g, '');
  const text = `Hi%2C%20I'm%20interested%20in%20purchasing%20${encodeURIComponent(product.name)}%20priced%20at%20$${price}.%20Please%20confirm%20availability.`;
  const waUrl = `https://wa.me/${num}?text=${text}`;

  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/products/${product.slug}`} className="product-card-link">
        <LazyLoad height={280} offset={100}>
          <div className="product-card-image-wrap">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={`Elegant ${product.name} from Abera`}
                className="product-card-image"
              />
            ) : (
              <div className="product-card-placeholder">Abera</div>
            )}
          </div>
        </LazyLoad>
        <h3 className="product-card-name">{product.name}</h3>
        <div className="product-card-price-wrap">
          {hasDiscount && (
            <span className="product-card-original">${Number(originalPrice).toFixed(2)}</span>
          )}
          <span className="product-card-price">${Number(price).toFixed(2)}</span>
        </div>
      </Link>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="product-card-buy btn-purple"
        aria-label={`Buy ${product.name} via WhatsApp`}
      >
        Buy Now
      </a>
    </motion.article>
  );
}
