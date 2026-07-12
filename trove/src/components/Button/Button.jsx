import { motion } from 'framer-motion';
import './Button.css';

function Button({ children, variant = 'primary', className = '', ...rest }) {
  return (
    <motion.button
      className={`btn btn--${variant} ${className}`.trim()}
      whileTap={{ scale: 0.96 }}
      whileHover={{ y: -1 }}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

export default Button;
