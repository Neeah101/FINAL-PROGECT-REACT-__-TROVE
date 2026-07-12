import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import Card from '../../components/Card/Card.jsx';
import Button from '../../components/Button/Button.jsx';
import { addToCart } from '../../redux/slices/cartSlice.js';
import { toggleFavorite, selectFavoriteIds } from '../../redux/slices/favoritesSlice.js';

function ProductGrid({ products }) {
  const dispatch = useDispatch();
  const favoriteIds = useSelector(selectFavoriteIds);

  if (products.length === 0) {
    return <p className="products__empty">No products match your search. Try another term.</p>;
  }

  return (
    <div className="products__grid">
      {products.map((product) => {
        const isFavorite = favoriteIds.includes(product.id);
        return (
          <Card
            key={product.id}
            eyebrow={product.category}
            footer={
              <>
                <span className="price">${product.price.toFixed(2)}</span>
                <Button variant="secondary" onClick={() => dispatch(addToCart(product))}>
                  Add to cart
                </Button>
              </>
            }
          >
            <img className="products__thumb" src={product.image} alt={product.title} />
            <Link to={`/products/${product.id}`} className="products__title">
              {product.title}
            </Link>
            <button
              className={`products__fav ${isFavorite ? 'is-active' : ''}`}
              onClick={() => dispatch(toggleFavorite(product.id))}
              aria-pressed={isFavorite}
              aria-label="Toggle favorite"
            >
              {isFavorite ? '♥ Favorited' : '♡ Favorite'}
            </button>
          </Card>
        );
      })}
    </div>
  );
}

export default ProductGrid;
