import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useGetProductsQuery } from '../services/productService';
import { setSelectedCategory } from '../store/userSlice';
import ProductCard from '../components/ProductCard';
import bannerImg from '../assets/banner.png';
import './Products.css';

const Home = () => {
  const dispatch = useDispatch();
  // Ambil keyword pencarian dan kategori dari state Redux (yang diketik dari Navbar)
  const searchQuery = useSelector((state) => state.user.searchQuery);
  const selectedCategory = useSelector((state) => state.user.selectedCategory);
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [showAll, setShowAll] = useState(false);
  const INITIAL_LIMIT = 15;

  // Debounce effect: tunggu 500ms setelah user selesai mengetik di Navbar sebelum melakukan fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setShowAll(false); // Reset ke 3 baris awal saat mencari kata baru
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const { data, isLoading, error, isFetching } = useGetProductsQuery({ search: debouncedSearch, category: selectedCategory });

  return (
    <div className="page-wrapper animate-fade-in">
      
      {/* Banner Utama */}
      <div className="ecommerce-banner">
        <img src={bannerImg} alt="Promo E-Commerce" className="banner-img" />
        <div className="banner-content">
          <h2>Premium Selection</h2>
          <p>Temukan berbagai produk unggulan dengan harga spesial khusus hari ini.</p>
        </div>
      </div>

      <div className="header-section" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <h1 style={{ margin: 0, fontSize: '2rem', color: 'var(--text-main)' }}>Dashboard Products</h1>
          {selectedCategory && (
            <span style={{ 
              background: 'rgba(230,0,0,0.1)', color: 'var(--primary)', 
              padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 600,
              border: '1px solid rgba(230,0,0,0.3)', display: 'flex', alignItems: 'center', gap: '0.5rem'
            }}>
              Kategori: {selectedCategory.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              <button 
                onClick={() => dispatch(setSelectedCategory(''))}
                style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: 0, fontSize: '1.2rem', lineHeight: 1 }}
                title="Hapus Filter"
              >
                &times;
              </button>
            </span>
          )}
        </div>
      </div>

      {error ? (
        <div className="error-message" style={{ color: 'var(--danger)', padding: '2rem', textAlign: 'center' }}>
          Terjadi kesalahan saat memuat data produk.
        </div>
      ) : (
        <div style={{ position: 'relative' }}>
          
          {/* Tampilkan indikator loading halus di atas grid jika sedang refetching pencarian */}
          {isFetching && !isLoading && (
            <div style={{ position: 'absolute', top: '-1.5rem', right: '0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Mencari...
            </div>
          )}

          {isLoading ? (
            <div className="loading" style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
              Memuat katalog produk...
            </div>
          ) : (
            <>
              <div className="products-grid">
                {data?.products?.length > 0 ? (
                  (showAll ? data.products : data.products.slice(0, INITIAL_LIMIT)).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))
                ) : (
                  <div className="no-results" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
                    <h3>Tidak ada produk ditemukan.</h3>
                    <p>Cobalah mencari dengan kata kunci lain (misalnya: "laptop", "beauty").</p>
                  </div>
                )}
              </div>
              
              {!showAll && data?.products?.length > INITIAL_LIMIT && (
                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                  <button 
                    onClick={() => setShowAll(true)} 
                    className="btn btn-secondary"
                    style={{ padding: '0.8rem 2.5rem', borderRadius: '30px' }}
                  >
                    Lihat Selengkapnya
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
