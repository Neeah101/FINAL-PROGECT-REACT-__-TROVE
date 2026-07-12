import Navbar from '../components/Navbar/Navbar.jsx';
import Footer from '../components/Footer/Footer.jsx';
import ScrollToTopButton from '../components/ScrollToTopButton/ScrollToTopButton.jsx';

function MainLayout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="container" style={{ minHeight: '70vh', paddingTop: 32, paddingBottom: 32 }}>
        {children}
      </main>

     <Footer />
    <ScrollToTopButton />

    </div>
  );
}

export default MainLayout;
