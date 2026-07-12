import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Card from '../../components/Card/Card.jsx';
import './Home.css';

const CATEGORIES = [
  { name: 'Electronics', tag: 'stall 01', slug: 'electronics' },
  { name: "Men's clothing", tag: 'stall 02', slug: "men's clothing" },
  { name: "Women's clothing", tag: 'stall 03', slug: "women's clothing" },
  { name: 'Jewelery', tag: 'stall 04', slug: 'jewelery' },
];

function Home() {
  return (
    <div className="home">
      <motion.section
        className="home__hero"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <span className="eyebrow">est. today, built for a final project</span>
        <h1>A tidy little bazaar of real products, real prices, real receipts.</h1>
        <p className="home__lede">
          Trove pulls live inventory from a real REST API, lets you browse by stall,
          add things to a cart, and check out the whole flow — login, favorites, and all.
        </p>
        <div className="home__cta">
          <Link to="/products" className="home__cta-link">
            Browse the stalls →
          </Link>
        </div>
      </motion.section>

      <section>
        <h2>Stalls</h2>
        <div className="home__grid">
          {CATEGORIES.map((category) => (
            <Card key={category.name} eyebrow={category.tag}>
              <h3 style={{ margin: 0 }}>{category.name}</h3>
              <Link to={`/products?category=${encodeURIComponent(category.slug)}`}>
                Visit stall →
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
