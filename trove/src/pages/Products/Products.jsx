import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import useFetch from '../../hooks/useFetch.js';
import Spinner from '../../components/Spinner/Spinner.jsx';
import ErrorAlert from '../../components/ErrorAlert/ErrorAlert.jsx';
import SearchBar from './SearchBar.jsx';
import CategoryFilter from './CategoryFilter.jsx';
import ProductGrid from './ProductGrid.jsx';
import './Products.css';

function Products() {
  const { data: products, isLoading, error, refetch } = useFetch('/products', []);
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');

  const categories = useMemo(
    () => (products ? [...new Set(products.map((p) => p.category))] : []),
    [products],
  );

  const filtered = useMemo(() => {
    if (!products) return [];
    return products.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'all' || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <h1>Products</h1>

      <div className="products__controls">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter value={category} onChange={setCategory} categories={categories} />
      </div>

      {isLoading && <Spinner label="Fetching products…" />}
      {error && <ErrorAlert message={error} onRetry={refetch} />}
      {!isLoading && !error && <ProductGrid products={filtered} />}
    </motion.div>
  );
}

export default Products;
