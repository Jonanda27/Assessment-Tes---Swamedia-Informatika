import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useGetProductQuery, useUpdateProductMutation, useDeleteProductMutation } from '../services/productService';
import toast from 'react-hot-toast';
import './Detail.css';

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Ambil data produk yang di-passing dari halaman Beranda (sebagai fallback agar instan & kebal error mock)
  const localProduct = location.state?.product;
  const { data: fetchedProduct, isLoading, error } = useGetProductQuery(id);
  
  const product = fetchedProduct || localProduct;
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    stock: '',
    category: '',
    brand: '',
    description: '',
  });

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title || '',
        price: product.price || 0,
        stock: product.stock || 0,
        category: product.category || '',
        brand: product.brand || '',
        description: product.description || '',
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      await updateProduct({ 
        id, 
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock)
      }).unwrap();
      setEditMode(false);
      toast.success('Produk berhasil diperbarui!');
    } catch (err) {
      console.error('Failed to update product', err);
      toast.error('Failed to update product');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    
    try {
      await deleteProduct(id).unwrap();
      toast.success('Produk berhasil dihapus!');
      navigate('/');
    } catch (err) {
      console.error('Failed to delete product', err);
      toast.error('Gagal menghapus produk');
    }
  };

  if (isLoading && !product) return <div className="detail-loading">Memuat detail produk...</div>;
  if (error && !product) return <div className="detail-error">Gagal memuat detail produk. Ini mungkin produk simulasi.</div>;
  if (!product) return <div className="detail-error">Produk tidak ditemukan.</div>;

  return (
    <div className="page-wrapper animate-fade-in">
      <button className="btn btn-secondary back-btn" onClick={() => navigate('/')}>
        &larr; Kembali
      </button>

      <div className="detail-layout">
        <div className="detail-gallery glass-panel">
          <div className="main-image">
            <img src={product.images?.[0] || product.thumbnail} alt={product.title} />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="thumbnail-list">
              {product.images.map((img, idx) => (
                <img key={idx} src={img} alt={`${product.title} ${idx}`} className="thumb-item" />
              ))}
            </div>
          )}
        </div>

        <div className="detail-info-card glass-panel">
          {editMode ? (
            <div className="edit-form" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label style={{ fontSize: '0.85rem', marginBottom: '0.3rem', color: 'var(--text-muted)' }}>Nama Produk</label>
                <input type="text" name="title" className="input-control" value={formData.title} onChange={handleChange} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={{ fontSize: '0.85rem', marginBottom: '0.3rem', color: 'var(--text-muted)' }}>Harga (USD)</label>
                  <input type="number" step="0.01" name="price" className="input-control" value={formData.price} onChange={handleChange} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={{ fontSize: '0.85rem', marginBottom: '0.3rem', color: 'var(--text-muted)' }}>Stok</label>
                  <input type="number" name="stock" className="input-control" value={formData.stock} onChange={handleChange} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={{ fontSize: '0.85rem', marginBottom: '0.3rem', color: 'var(--text-muted)' }}>Kategori</label>
                  <div className="select-wrapper">
                    <select 
                      name="category" 
                      className="input-control select-control" 
                      value={formData.category} 
                      onChange={handleChange}
                    >
                      <option value="">Pilih Kategori...</option>
                      <option value="beauty">Beauty</option>
                      <option value="fragrances">Fragrances</option>
                      <option value="furniture">Furniture</option>
                      <option value="groceries">Groceries</option>
                      <option value="laptops">Laptops</option>
                      <option value="smartphones">Smartphones</option>
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={{ fontSize: '0.85rem', marginBottom: '0.3rem', color: 'var(--text-muted)' }}>Merek (Brand)</label>
                  <input type="text" name="brand" className="input-control" value={formData.brand} onChange={handleChange} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label style={{ fontSize: '0.85rem', marginBottom: '0.3rem', color: 'var(--text-muted)' }}>Deskripsi</label>
                <textarea name="description" className="input-control" style={{ minHeight: '100px', resize: 'vertical' }} value={formData.description} onChange={handleChange} />
              </div>
              <div className="edit-actions" style={{ marginTop: '1rem' }}>
                <button onClick={handleUpdate} className="btn btn-primary" disabled={isUpdating}>
                  {isUpdating ? 'Menyimpan...' : 'Simpan Perubahan'}
                </button>
                <button onClick={() => setEditMode(false)} className="btn btn-secondary" disabled={isUpdating}>
                  Batal
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="detail-meta">
                <span className="badge">{product.category}</span>
                <span className="brand-name">{product.brand}</span>
              </div>
              <h1 className="detail-title">{product.title}</h1>
              <div className="detail-rating-stock">
                <span className="rating">★ {product.rating}</span>
                <span className="stock">Stok: {product.stock} ({product.availabilityStatus})</span>
              </div>
              <p className="detail-price">${product.price} <span className="discount">-{product.discountPercentage}% OFF</span></p>
              
              <div className="detail-divider"></div>
              
              <h3 className="section-title">Deskripsi Produk</h3>
              <p className="detail-description">{product.description}</p>
              
              <div className="detail-grid">
                <div className="info-item">
                  <strong>Pengiriman:</strong> {product.shippingInformation}
                </div>
                <div className="info-item">
                  <strong>Garansi:</strong> {product.warrantyInformation}
                </div>
                <div className="info-item">
                  <strong>Kebijakan Retur:</strong> {product.returnPolicy}
                </div>
                <div className="info-item">
                  <strong>Min. Pemesanan:</strong> {product.minimumOrderQuantity}
                </div>
              </div>
              
              <div className="detail-actions">
                <button onClick={() => setEditMode(true)} className="btn btn-primary">
                  Edit Judul
                </button>
                <button onClick={handleDelete} className="btn btn-danger" disabled={isDeleting}>
                  {isDeleting ? 'Menghapus...' : 'Hapus Produk'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      
      {product.reviews && product.reviews.length > 0 && (
        <div className="reviews-section">
          <h2>Ulasan Pelanggan</h2>
          <div className="reviews-grid">
            {product.reviews.map((review, idx) => (
              <div key={idx} className="review-card glass-panel">
                <div className="review-header">
                  <span className="reviewer-name">{review.reviewerName}</span>
                  <span className="review-date">{new Date(review.date).toLocaleDateString()}</span>
                </div>
                <div className="review-rating">
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </div>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Detail;
