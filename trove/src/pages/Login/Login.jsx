import { useForm } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext.jsx';
import Button from '../../components/Button/Button.jsx';
import './Login.css';

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { username: '', password: '' } });
  const { login, error: authError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const onSubmit = async (formValues) => {
    const success = await login(formValues);
    if (success) {
      const redirectTo = location.state?.from?.pathname || '/profile';
      navigate(redirectTo, { replace: true });
    }
  };

  return (
    <motion.div
      className="login"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h1>Log in</h1>
      <p className="login__hint">
        Demo account — username <code>mor_2314</code>, password <code>83r5^_</code>
      </p>

      <form className="login__form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="username">Username or email</label>
        <input
          id="username"
          type="text"
          {...register('username', {
            required: 'Username or email is required',
            minLength: { value: 3, message: 'Must be at least 3 characters' },
            validate: (value) =>
              !value.includes('@') ||
              /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
              'Enter a valid email address',
          })}
        />
        {errors.username && <span className="login__error">{errors.username.message}</span>}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          {...register('password', {
            required: 'Password is required',
            minLength: { value: 4, message: 'Password must be at least 4 characters' },
          })}
        />
        {errors.password && <span className="login__error">{errors.password.message}</span>}

        {authError && <span className="login__error login__error--auth">{authError}</span>}

        <Button variant="primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in…' : 'Log in'}
        </Button>
      </form>
    </motion.div>
  );
}

export default Login;
