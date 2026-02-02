import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import LazyLoad from 'react-lazyload';
import { motion } from 'framer-motion';
import { getProduct, getConfig, logInquiry } from '../services/api';
import '../styles/product-detail.css';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [waNumber, setWaNumber] = useState('+1234567890');

  useEffect(() => {
    getProduct(slug)
      .then((r) => {
        setProduct(r.data);
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
    getConfig().then((r) => r.data?.whatsapp_number && setWaNumber(r.data.whatsapp_number)).catch(() => {});
  }, [slug]);

  const handleBuyClick = () => {
    if (product) {
      logInquiry({ product_slug: product.slug, metadata: {} }).catch(() => {});
    }
  };

  if (loading) return <div className="product-detail-page"><p className="product-detail-loading">Loading...</p></div>;
  if (!product) return <div className="product-detail-page"><p className="product-detail-error">Product not found.</p></div>;

  const price = product.effective_price ?? product.price;
  const originalPrice = product.price;
  const hasDiscount = product.is_discounted && Number(price) < Number(originalPrice);
  const num = waNumber.replace(/\D/g, '');
  const text = `Hi%2C%20I'm%20interested%20in%20purchasing%20${encodeURIComponent(product.name)}%20priced%20at%20$${price}.%20Please%20confirm%20availability.`;
  const waUrl = `https://wa.me/${num}?text=${text}`;

  const schema = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    ...(product.image_url && { image: product.image_url }),
    description: product.description,
    offers: {
      '@type': 'Offer',
      price: String(price),
      priceCurrency: 'USD',
    },
  };

  return (
    <>
      <Helmet>
        <title>Abera - {product.name}</title>
        <meta name="description" content={product.description?.slice(0, 150) || `Elegant ${product.name} from Abera.`} />
        <meta name="keywords" content={`${product.name}, women's wear, Abera, ${product.category_name || ''}`} />
        <link rel="canonical" href={typeof window !== 'undefined' ? window.location.href : ''} />
        <meta property="og:title" content={`Abera - ${product.name}`} />
        <meta property="og:description" content={product.description?.slice(0, 150) || product.name} />
        <meta property="og:image" content={product.image_url || ''} />
        <meta property="og:type" content="product" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={product.name} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <div className="product-detail-page">
        <motion.article
          className="product-detail-inner"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="product-detail-image-wrap">
            <LazyLoad height={480}>
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={`Elegant ${product.name} from Abera`}
                  className="product-detail-image"
                />
              ) : (
                <div className="product-detail-placeholder">Abera</div>
              )}
            </LazyLoad>
          </div>
          <div className="product-detail-content">
            <Link to={`/categories/${product.category?.slug || ''}`} className="product-detail-category">
              {product.category_name}
            </Link>
            <h1 className="product-detail-name">{product.name}</h1>
            <p className="product-detail-description">{product.description}</p>
            <div className="product-detail-price-wrap">
              {hasDiscount && (
                <span className="product-detail-original">${Number(originalPrice).toFixed(2)}</span>
              )}
              <span className="product-detail-price">${Number(price).toFixed(2)}</span>
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="product-detail-buy btn-purple"
              onClick={handleBuyClick}
              aria-label={`Buy ${product.name} via WhatsApp`}
            >
              Buy Now
            </a>
          </div>
        </motion.article>
      </div>
    </>
  );
}
