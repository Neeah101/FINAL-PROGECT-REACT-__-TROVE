import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import useFetch from '../../hooks/useFetch.js';
import Spinner from '../../components/Spinner/Spinner.jsx';
import ErrorAlert from '../../components/ErrorAlert/ErrorAlert.jsx';
import Button from '../../components/Button/Button.jsx';
import { addToCart } from '../../redux/slices/cartSlice.js';
import { toggleFavorite, selectFavoriteIds } from '../../redux/slices/favoritesSlice.js';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const favoriteIds = useSelector(selectFavoriteIds);

  const { data: product, isLoading, error, refetch } = useFetch(`/products/${id}`, [id]);
  const isFavorite = product ? favoriteIds.includes(product.id) : false;

  if (isLoading) return <Spinner label="Loading product…" />;
  if (error) return <ErrorAlert message={error} onRetry={refetch} />;
  if (!product) return null;

  return (
    <motion.div
      className="product-detail"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <button className="product-detail__back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="product-detail__grid">
        <img src={product.image} alt={product.title} className="product-detail__image" />
        <div>
          <span className="eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="product-detail__desc">{product.description}</p>
          <p className="price product-detail__price">${product.price.toFixed(2)}</p>

          <div className="product-detail__actions">
            <Button variant="primary" onClick={() => dispatch(addToCart(product))}>
              Add to cart
            </Button>
            <Button variant="secondary" onClick={() => dispatch(toggleFavorite(product.id))}>
              {isFavorite ? '♥ Favorited' : '♡ Favorite'}
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductDetail;
