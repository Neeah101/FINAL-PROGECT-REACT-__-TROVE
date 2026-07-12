import { motion } from 'framer-motion';
import './Card.css';

function Card({ eyebrow, footer, children, className = '', ...rest }) {
  return (
    <motion.div
      className={`card ${className}`.trim()}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      {...rest}
    >
      {eyebrow && <span className="eyebrow card__eyebrow">{eyebrow}</span>}
      <div className="card__body">{children}</div>
      {footer && <div className="card__footer">{footer}</div>}
    </motion.div>
  );
}

export default Card;
