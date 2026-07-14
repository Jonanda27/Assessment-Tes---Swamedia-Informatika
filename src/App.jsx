import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Home from './pages/Home';
import Detail from './pages/Detail';
import AddProduct from './pages/AddProduct';
import { useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';

function App() {
  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);

  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(17, 17, 17, 0.85)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            fontFamily: 'Outfit, sans-serif',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)',
            padding: '14px 20px',
            borderRadius: '10px',
            fontSize: '0.95rem',
            letterSpacing: '0.2px'
          },
          success: {
            iconTheme: {
              primary: '#00cc66',
              secondary: '#111',
            },
            style: {
              border: '1px solid rgba(0, 204, 102, 0.2)',
              boxShadow: '0 8px 30px rgba(0, 204, 102, 0.1)',
            }
          },
          error: {
            iconTheme: {
              primary: '#e60000',
              secondary: '#fff',
            },
            style: {
              border: '1px solid rgba(230, 0, 0, 0.3)',
              boxShadow: '0 8px 30px rgba(230, 0, 0, 0.25)',
            }
          },
        }}
      />
      <Routes>
        <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" replace />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/products/:id" element={<Detail />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
