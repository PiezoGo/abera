import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { getCategory, getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import '../styles/category.css';

const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A–Z' },
];

export default function Category() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const isAll = slug === 'all';

  useEffect(() => {
    if (isAll) {
      setCategory({ name: 'All Products', slug: 'all', description: 'Browse all products.' });
    } else {
      getCategory(slug).then((r) => setCategory(r.data)).catch(() => setCategory(null));
    }
  }, [slug, isAll]);

  useEffect(() => {
    setLoading(true);
    const params = { page, page_size: 12, sort: sort || undefined, search: searchQuery || undefined };
    if (!isAll) params.category = slug;
    getProducts(params)
      .then((r) => {
        setProducts(r.data.results || r.data || []);
        const count = r.data.count ?? (r.data.results || r.data)?.length ?? 0;
        setTotalPages(Math.max(1, Math.ceil(count / 12)));
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [slug, isAll, page, sort, searchQuery]);

  const title = category?.name || (isAll ? 'All Products' : 'Category');
  const description = category?.description || `Shop ${title} at Abera.`;

  return (
    <>
      <Helmet>
        <title>Abera - {title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={`${title}, women's wear, Abera`} />
        <link rel="canonical" href={typeof window !== 'undefined' ? window.location.href : ''} />
      </Helmet>
      <div className="category-page">
        <header className="category-banner bg-purple">
          <div className="category-banner-inner">
            <h1 className="category-title">{title}</h1>
            {searchQuery && <p className="category-search-info">Search: &ldquo;{searchQuery}&rdquo;</p>}
          </div>
        </header>

        <div className="category-layout">
          <aside className="category-sidebar">
            <div className="sidebar-block">
              <label htmlFor="sort-select" className="sidebar-label">Sort by</label>
              <select
                id="sort-select"
                value={sort}
                onChange={(e) => { setSort(e.target.value); setPage(1); }}
                className="sidebar-select"
                aria-label="Sort products"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value || 'default'} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </aside>

          <div className="category-main">
            {loading ? (
              <p className="category-loading">Loading...</p>
            ) : products.length === 0 ? (
              <p className="category-empty">No products found.</p>
            ) : (
              <>
                <motion.div
                  className="product-grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </motion.div>
                {totalPages > 1 && (
                  <nav className="pagination" aria-label="Product pagination">
                    <button
                      type="button"
                      className="pagination-btn"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => p - 1)}
                      aria-label="Previous page"
                    >
                      &laquo; Prev
                    </button>
                    <span className="pagination-info">
                      Page {page} of {totalPages}
                    </span>
                    <button
                      type="button"
                      className="pagination-btn"
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      aria-label="Next page"
                    >
                      Next &raquo;
                    </button>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
