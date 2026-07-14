import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAddProductMutation } from '../services/productService';
import toast from 'react-hot-toast';
import './AddProduct.css';

const AddProduct = () => {
  const navigate = useNavigate();
  const [addProduct, { isLoading }] = useAddProductMutation();
  
  const [formData, setFormData] = useState({
    title: '',
    category: 'beauty',
    price: '',
    stock: '',
    brand: '',
    description: '',
    thumbnail: ''
  });

  const [imageMode, setImageMode] = useState('url'); // 'url' or 'upload'
  const [previewUrl, setPreviewUrl] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Update preview if URL changes
    if (name === 'thumbnail' && imageMode === 'url') {
      setPreviewUrl(value);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setFormData(prev => ({ ...prev, thumbnail: url })); // using object URL for preview purposes
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock)
      };
      
      await addProduct(payload).unwrap();
      toast.success('Produk berhasil ditambahkan!');
      navigate('/');
    } catch (err) {
      console.error('Failed to add product', err);
      toast.error('Gagal menambahkan produk');
    }
  };

  return (
    <div className="page-wrapper animate-fade-in add-product-container">
      
      <div className="add-product-header">
        <h1>Tambah Produk</h1>
        <p>Lengkapi informasi produk secara detail untuk menyimpannya ke dalam katalog.</p>
      </div>

      <div className="add-product-card glass-panel">
        <form onSubmit={handleSubmit} className="new-product-form">
          
          <h3 className="section-heading">Informasi Dasar</h3>
          <div className="form-stack">
            <div className="input-group">
              <label htmlFor="title">Nama Produk <span className="req">*</span></label>
              <input
                type="text"
                id="title"
                name="title"
                className="input-control"
                placeholder="Contoh: Lipstik Matte Merah"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="category">Kategori <span className="req">*</span></label>
              <div className="select-wrapper">
                <select 
                  id="category" 
                  name="category" 
                  className="input-control select-control"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="beauty">Beauty</option>
                  <option value="fragrances">Fragrances</option>
                  <option value="furniture">Furniture</option>
                  <option value="groceries">Groceries</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="brand">Merek (Brand)</label>
              <input
                type="text"
                id="brand"
                name="brand"
                className="input-control"
                placeholder="Merek produk"
                value={formData.brand}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label htmlFor="description">Deskripsi</label>
              <textarea
                id="description"
                name="description"
                className="input-control textarea-control"
                placeholder="Tuliskan deskripsi produk..."
                value={formData.description}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          <hr className="form-divider" />

          <h3 className="section-heading">Harga & Inventaris</h3>
          <div className="form-stack">
            <div className="input-group">
              <label htmlFor="price">Harga Jual (USD) <span className="req">*</span></label>
              <div className="input-prefix-wrapper">
                <span className="prefix">$</span>
                <input
                  type="number"
                  step="0.01"
                  id="price"
                  name="price"
                  className="input-control pl-prefix"
                  placeholder="0.00"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="stock">Stok Tersedia <span className="req">*</span></label>
              <input
                type="number"
                id="stock"
                name="stock"
                className="input-control"
                placeholder="Jumlah stok"
                value={formData.stock}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <hr className="form-divider" />

          <h3 className="section-heading">Media Gambar</h3>
          <div className="form-stack">
            <div className="image-mode-tabs">
              <button 
                type="button" 
                className={`tab-btn ${imageMode === 'url' ? 'active' : ''}`}
                onClick={() => setImageMode('url')}
              >
                Gunakan URL
              </button>
              <button 
                type="button" 
                className={`tab-btn ${imageMode === 'upload' ? 'active' : ''}`}
                onClick={() => setImageMode('upload')}
              >
                Upload File
              </button>
            </div>

            <div className="image-input-container">
              {imageMode === 'url' ? (
                <div className="input-group">
                  <label htmlFor="thumbnail">URL Gambar Profil</label>
                  <input
                    type="url"
                    id="thumbnail"
                    name="thumbnail"
                    className="input-control"
                    placeholder="https://..."
                    value={imageMode === 'url' ? formData.thumbnail : ''}
                    onChange={handleChange}
                  />
                </div>
              ) : (
                <div className="input-group">
                  <label htmlFor="file-upload" className="file-upload-box">
                    <input
                      type="file"
                      id="file-upload"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden-file-input"
                    />
                    <div className="upload-placeholder">
                      <span className="upload-icon">📁</span>
                      <p>Klik untuk memilih gambar dari perangkat Anda</p>
                    </div>
                  </label>
                </div>
              )}

              {/* Image Preview */}
              {previewUrl && (
                <div className="image-preview animate-fade-in">
                  <p>Pratinjau:</p>
                  <img src={previewUrl} alt="Preview" onError={(e) => e.target.style.display='none'} />
                </div>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary btn-lg" onClick={() => navigate('/')}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary btn-lg" disabled={isLoading}>
              {isLoading ? 'Menyimpan...' : 'Simpan Produk'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddProduct;
