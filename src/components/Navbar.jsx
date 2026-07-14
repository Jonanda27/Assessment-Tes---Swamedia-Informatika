import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout, setSearchQuery, setSelectedCategory } from '../store/userSlice';
import './Navbar.css';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);
  const searchQuery = useSelector((state) => state.user.searchQuery);
  const [categories, setCategories] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    fetch('https://dummyjson.com/products/category-list')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(console.error);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleCategoryClick = (category) => {
    dispatch(setSelectedCategory(category));
    dispatch(setSearchQuery('')); // Reset pencarian jika klik kategori
    setIsMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-content">
        
        {/* Nav Menu Kiri (Products Mega Menu) */}
        <div className="navbar-menu">
          <div 
            className="menu-item" 
            onMouseEnter={() => setIsMenuOpen(true)}
            onMouseLeave={() => setIsMenuOpen(false)}
          >
            <span className="menu-title">Products <span className="menu-arrow">▾</span></span>
            
            {isMenuOpen && (
              <div className="mega-menu glass-panel">
                <div className="mega-menu-header">
                  <span className="mega-menu-title">EXPLORE CATEGORIES</span>
                </div>
                <div className="mega-menu-grid">
                  {categories.map((cat, idx) => (
                    <div 
                      key={idx} 
                      className="mega-menu-link"
                      onClick={() => handleCategoryClick(cat)}
                    >
                      {cat.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Search Bar di Tengah */}
        <div className="navbar-search">
          <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            type="text" 
            placeholder="Cari produk..."
            value={searchQuery}
            onChange={(e) => {
              dispatch(setSearchQuery(e.target.value));
              dispatch(setSelectedCategory('')); // Reset kategori jika mengetik pencarian
            }}
            className="navbar-search-input"
          />
        </div>

        {/* Profil dan Logout di Kanan */}
        <div className="navbar-actions">
          <span className="navbar-user">Hi, {user?.firstName}</span>
          <button 
            onClick={handleLogout} 
            className="btn btn-danger"
            style={{ padding: '0.35rem 0.85rem', fontSize: '0.75rem', borderRadius: '4px' }}
          >
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
