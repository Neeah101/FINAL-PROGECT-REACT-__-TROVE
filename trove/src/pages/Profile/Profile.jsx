import { useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext.jsx';
import { selectCartItems, selectCartTotal } from '../../redux/slices/cartSlice.js';
import Card from '../../components/Card/Card.jsx';
import Button from '../../components/Button/Button.jsx';
import Modal from '../../components/Modal/Modal.jsx';
import ErrorAlert from '../../components/ErrorAlert/ErrorAlert.jsx';
import { createProduct } from '../../services/api.js';
import './Profile.css';

const EMPTY_FORM = { title: '', price: '', category: '' };

function Profile() {
  const { user } = useAuth();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);

  const [form, setForm] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [createdProduct, setCreatedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const result = await createProduct({
        title: form.title,
        price: Number(form.price),
        category: form.category,
      });
      setCreatedProduct(result);
      setIsModalOpen(true);
      setForm(EMPTY_FORM);
    } catch {
      setSubmitError('Could not create the product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      className="profile"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h1>Your profile</h1>
      <p className="profile__user">
        Logged in as <strong>{user?.username}</strong>
      </p>

      <section className="profile__section">
        <h2>Cart summary</h2>
        {cartItems.length === 0 ? (
          <p className="profile__empty">Your cart is empty — go add something from the stalls.</p>
        ) : (
          <>
            <ul className="profile__cart-list">
              {cartItems.map((item) => (
                <li key={item.id}>
                  {item.title} × {item.quantity}
                  <span className="price"> ${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <p className="profile__total">
              Total: <span className="price">${cartTotal.toFixed(2)}</span>
            </p>
          </>
        )}
      </section>

      <section className="profile__section">
        <h2>List a new product</h2>
        <Card>
          <form className="profile__form" onSubmit={handleSubmit}>
            <label htmlFor="title">Title</label>
            <input id="title" required value={form.title} onChange={handleChange('title')} />

            <label htmlFor="price">Price (USD)</label>
            <input
              id="price"
              type="number"
              min="0"
              step="0.01"
              required
              value={form.price}
              onChange={handleChange('price')}
            />

            <label htmlFor="category">Category</label>
            <input id="category" required value={form.category} onChange={handleChange('category')} />

            {submitError && <ErrorAlert message={submitError} />}

            <Button variant="primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Publishing…' : 'Publish product'}
            </Button>
          </form>
        </Card>
      </section>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Product published">
        <p>
          <strong>{createdProduct?.title}</strong> was created with id #{createdProduct?.id}.
        </p>
        <Button variant="primary" onClick={() => setIsModalOpen(false)}>
          Done
        </Button>
      </Modal>
    </motion.div>
  );
}

export default Profile;
