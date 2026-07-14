import './Footer.css';

const Footer = () => {
  return (
    <footer className="dashboard-footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} MiniStore. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Kebijakan Privasi</a>
          <a href="#">Syarat & Ketentuan</a>
          <a href="#">Pusat Bantuan</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
