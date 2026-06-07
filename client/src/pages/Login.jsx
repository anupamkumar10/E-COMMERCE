import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { login, register, clearError } from '../store/slices/authSlice';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, userInfo } = useSelector((s) => s.auth);

  useEffect(() => {
    if (userInfo) navigate('/');
    return () => dispatch(clearError());
  }, [userInfo, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      if (form.password !== form.confirmPassword) return;
      dispatch(register({ name: form.name, email: form.email, password: form.password }));
    } else {
      dispatch(login({ email: form.email, password: form.password }));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="glass rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-accent-pink flex items-center justify-center">
                <span className="text-white font-display font-bold text-2xl">S</span>
              </div>
            </Link>
            <h1 className="font-display text-3xl font-bold text-white">{isRegister ? 'Create Account' : 'Welcome Back'}</h1>
            <p className="text-white/60 mt-2">{isRegister ? 'Join ShopVerse today' : 'Sign in to your account'}</p>
          </div>

          {error && <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-200 text-sm">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <input type="text" placeholder="Full Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field bg-white/10 border-white/20 text-white placeholder:text-white/50" />
            )}
            <input type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field bg-white/10 border-white/20 text-white placeholder:text-white/50" />
            <input type="password" placeholder="Password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-field bg-white/10 border-white/20 text-white placeholder:text-white/50" />
            {isRegister && (
              <input type="password" placeholder="Confirm Password" required value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} className="input-field bg-white/10 border-white/20 text-white placeholder:text-white/50" />
            )}
            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
              {loading ? 'Please wait...' : isRegister ? 'Sign Up' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-white/60 mt-6 text-sm">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button onClick={() => setIsRegister(!isRegister)} className="text-white font-semibold hover:underline">
              {isRegister ? 'Sign In' : 'Sign Up'}
            </button>
          </p>

          {!isRegister && (
            <div className="mt-6 p-4 bg-white/5 rounded-xl text-white/50 text-xs">
              <p className="font-semibold text-white/70 mb-1">Demo Accounts:</p>
              <p>Admin: admin@shopverse.com / admin123</p>
              <p>User: user@shopverse.com / user123</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
