import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getCategories } from '../services/api';
import '../styles/header.css';

export default function Header() {
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data.results || res.data))
      .catch(() => setCategories([]));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/categories/all?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/categories/all');
    }
  };

  return (
    <header className="header bg-purple" role="banner">
      <nav className="header-nav" aria-label="Main navigation">
        <Link to="/" className="header-logo" aria-label="Abera Home">
          Abera
        </Link>
        <ul className="header-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li className="dropdown-wrap">
            <button
              type="button"
              className="dropdown-trigger text-white"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
            >
              Categories
            </button>
            <AnimatePresence>
              {dropdownOpen && (
                <motion.ul
                  className="dropdown-menu"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  role="menu"
                >
                  <li role="none">
                    <Link
                      to="/categories/all"
                      className="text-white"
                      onClick={() => setDropdownOpen(false)}
                      role="menuitem"
                    >
                      All Products
                    </Link>
                  </li>
                  {categories.map((cat) => (
                    <li key={cat.id} role="none">
                      <Link
                        to={`/categories/${cat.slug}`}
                        className="text-white"
                        onClick={() => setDropdownOpen(false)}
                        role="menuitem"
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
          <li>
            <Link to="/about" className="text-white">About</Link>
          </li>
          <li>
            <Link to="/contact" className="text-white">Contact</Link>
          </li>
          <li>
            <Link to="/faq" className="text-white">FAQ</Link>
          </li>
        </ul>
        <form className="header-search" onSubmit={handleSearch} role="search">
          <label htmlFor="header-search-input" className="sr-only">Search products</label>
          <input
            id="header-search-input"
            type="search"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="header-search-input"
            aria-label="Search products"
          />
          <button type="submit" className="header-search-btn text-white">Search</button>
        </form>
      </nav>
    </header>
  );
}
