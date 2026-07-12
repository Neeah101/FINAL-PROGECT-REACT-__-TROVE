import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} Trove </span>
        <span className="footer__meta"></span>
      </div>
    </footer>
  );
}

export default Footer;
