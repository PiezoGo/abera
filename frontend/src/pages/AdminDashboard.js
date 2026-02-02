import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  getProducts,
  getCategories,
  getAnalytics,
  getDiscounts,
  deleteProduct,
  deleteCategory,
  deleteDiscount,
} from '../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import '../styles/admin-dashboard.css';

const TOKEN_KEY = 'abera_token';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [discounts, setDiscounts] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) {
      navigate('/admin/login');
      return;
    }
    Promise.all([
      getProducts({ page_size: 100 }).then((r) => setProducts(r.data.results || r.data || [])),
      getCategories().then((r) => setCategories(r.data.results || r.data || [])),
      getDiscounts().then((r) => setDiscounts(r.data.results || r.data || [])),
      getAnalytics().then((r) => setAnalytics(r.data)).catch(() => setAnalytics(null)),
    ]).finally(() => setLoading(false));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    navigate('/admin/login');
  };

  const handleDeleteProduct = (slug) => {
    if (window.confirm('Delete this product?')) {
      deleteProduct(slug).then(() => setProducts((p) => p.filter((x) => x.slug !== slug))).catch(() => {});
    }
  };

  const handleDeleteCategory = (slug) => {
    if (window.confirm('Delete this category? Products in it may be affected.')) {
      deleteCategory(slug).then(() => setCategories((c) => c.filter((x) => x.slug !== slug))).catch(() => {});
    }
  };

  const handleDeleteDiscount = (id) => {
    if (window.confirm('Delete this discount?')) {
      deleteDiscount(id).then(() => setDiscounts((d) => d.filter((x) => x.id !== id))).catch(() => {});
    }
  };

  if (!localStorage.getItem(TOKEN_KEY)) return null;

  const chartData = products.slice(0, 10).map((p) => ({ name: p.name.slice(0, 15), views: p.views || 0 }));

  return (
    <>
      <Helmet>
        <title>Abera - Admin Dashboard</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="admin-dashboard">
        <aside className="admin-sidebar bg-purple">
          <h2 className="admin-sidebar-title text-white">Abera Admin</h2>
          <nav className="admin-sidebar-nav" aria-label="Admin navigation">
            <button type="button" className={`admin-nav-btn ${tab === 'products' ? 'active' : ''} text-white`} onClick={() => setTab('products')}>
              Products
            </button>
            <button type="button" className={`admin-nav-btn ${tab === 'categories' ? 'active' : ''} text-white`} onClick={() => setTab('categories')}>
              Categories
            </button>
            <button type="button" className={`admin-nav-btn ${tab === 'discounts' ? 'active' : ''} text-white`} onClick={() => setTab('discounts')}>
              Discounts
            </button>
            <button type="button" className={`admin-nav-btn ${tab === 'analytics' ? 'active' : ''} text-white`} onClick={() => setTab('analytics')}>
              Analytics
            </button>
            <button type="button" className="admin-nav-btn text-white" onClick={handleLogout}>
              Logout
            </button>
          </nav>
          <Link to="/" className="admin-sidebar-link text-white">View store</Link>
        </aside>
        <main className="admin-main">
          {loading ? (
            <p className="admin-loading">Loading...</p>
          ) : (
            <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="admin-content">
              {tab === 'products' && (
                <>
                  <h1 className="admin-heading">Products</h1>
                  <p className="admin-hint">Add or edit products in <a href="/admin/" target="_blank" rel="noopener noreferrer">Django Admin</a>.</p>
                  <div className="admin-table-wrap">
                    <table className="admin-table" role="table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Category</th>
                          <th>Price</th>
                          <th>Views</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map((p) => (
                          <tr key={p.id}>
                            <td><Link to={`/products/${p.slug}`} className="admin-link">{p.name}</Link></td>
                            <td>{p.category_name}</td>
                            <td>${Number(p.effective_price ?? p.price).toFixed(2)}</td>
                            <td>{p.views ?? 0}</td>
                            <td>
                              <a href={`/admin/abera/product/`} target="_blank" rel="noopener noreferrer" className="admin-link">Edit</a>
                              {' · '}
                              <button type="button" className="admin-delete-btn" onClick={() => handleDeleteProduct(p.slug)}>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
              {tab === 'categories' && (
                <>
                  <h1 className="admin-heading">Categories</h1>
                  <p className="admin-hint">Manage in <a href="/admin/abera/category/" target="_blank" rel="noopener noreferrer">Django Admin</a>.</p>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Slug</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {categories.map((c) => (
                          <tr key={c.id}>
                            <td>{c.name}</td>
                            <td>{c.slug}</td>
                            <td>
                              <button type="button" className="admin-delete-btn" onClick={() => handleDeleteCategory(c.slug)}>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
              {tab === 'discounts' && (
                <>
                  <h1 className="admin-heading">Discounts</h1>
                  <p className="admin-hint">Category-wide discounts. Product-level discounts are set on each product in Django Admin.</p>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Category</th>
                          <th>Percentage</th>
                          <th>Start</th>
                          <th>End</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {discounts.map((d) => (
                          <tr key={d.id}>
                            <td>{d.category_name || '—'}</td>
                            <td>{d.percentage}%</td>
                            <td>{d.start_date ? new Date(d.start_date).toLocaleDateString() : '—'}</td>
                            <td>{d.end_date ? new Date(d.end_date).toLocaleDateString() : '—'}</td>
                            <td>
                              <button type="button" className="admin-delete-btn" onClick={() => handleDeleteDiscount(d.id)}>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
              {tab === 'analytics' && analytics && (
                <>
                  <h1 className="admin-heading">Analytics</h1>
                  <div className="admin-cards">
                    <div className="admin-card">
                      <span className="admin-card-value">{analytics.total_products ?? 0}</span>
                      <span className="admin-card-label">Products</span>
                    </div>
                    <div className="admin-card">
                      <span className="admin-card-value">{analytics.total_categories ?? 0}</span>
                      <span className="admin-card-label">Categories</span>
                    </div>
                    <div className="admin-card">
                      <span className="admin-card-value">{analytics.total_views ?? 0}</span>
                      <span className="admin-card-label">Total views</span>
                    </div>
                    <div className="admin-card">
                      <span className="admin-card-value">{analytics.recent_inquiries ?? 0}</span>
                      <span className="admin-card-label">Inquiries logged</span>
                    </div>
                  </div>
                  {chartData.length > 0 && (
                    <div className="admin-chart-wrap">
                      <h2 className="admin-chart-title">Product views (top 10)</h2>
                      <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={chartData} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
                          <XAxis dataKey="name" tick={{ fill: '#4B0082', fontSize: 12 }} />
                          <YAxis tick={{ fill: '#4B0082' }} />
                          <Tooltip contentStyle={{ background: '#fff', border: '1px solid #4B0082' }} />
                          <Bar dataKey="views" fill="#4B0082" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          )}
        </main>
      </div>
    </>
  );
}
