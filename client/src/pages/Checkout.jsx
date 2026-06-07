import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { clearCart, saveShippingAddress } from '../store/slices/cartSlice';
import { formatPrice } from '../utils/helpers';
import toast from 'react-hot-toast';

export default function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems } = useSelector((s) => s.cart);
  const { userInfo } = useSelector((s) => s.auth);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    street: '', city: '', state: '', zipCode: '', country: 'USA',
    paymentMethod: 'card',
  });

  const itemsPrice = cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const taxPrice = itemsPrice * 0.1;
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userInfo) { navigate('/login'); return; }
    setLoading(true);
    try {
      const orderItems = cartItems.map((i) => ({
        product: i._id, name: i.name, image: i.images?.[0], price: i.price, quantity: i.quantity,
      }));
      const { data: order } = await api.post('/orders', {
        orderItems,
        shippingAddress: form,
        paymentMethod: form.paymentMethod,
      });
      await api.put(`/orders/${order._id}/pay`, { id: 'mock_payment', status: 'completed' });
      dispatch(clearCart());
      dispatch(saveShippingAddress(form));
      toast.success('Order placed successfully!');
      navigate(`/orders/${order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed');
    }
    setLoading(false);
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="pt-24 pb-16 section-padding">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display text-4xl font-bold gradient-text mb-8">Checkout</h1>
        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              <h3 className="font-semibold text-lg">Shipping Address</h3>
              {['street', 'city', 'state', 'zipCode', 'country'].map((field) => (
                <input
                  key={field}
                  type="text"
                  required
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1')}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="input-field"
                />
              ))}
              <h3 className="font-semibold text-lg pt-4">Payment Method</h3>
              <select value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })} className="input-field">
                <option value="card">Credit/Debit Card</option>
                <option value="paypal">PayPal</option>
                <option value="cod">Cash on Delivery</option>
              </select>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 h-fit">
              <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
              {cartItems.map((item) => (
                <div key={item._id} className="flex justify-between text-sm py-2 border-b border-gray-100 dark:border-gray-800">
                  <span>{item.name} x{item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="space-y-2 mt-4 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(itemsPrice)}</span></div>
                <div className="flex justify-between"><span>Tax</span><span>{formatPrice(taxPrice)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{shippingPrice === 0 ? 'FREE' : formatPrice(shippingPrice)}</span></div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t"><span>Total</span><span className="text-primary-500">{formatPrice(totalPrice)}</span></div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full mt-6 disabled:opacity-50">
                {loading ? 'Processing...' : `Pay ${formatPrice(totalPrice)}`}
              </button>
            </motion.div>
          </div>
        </form>
      </div>
    </div>
  );
}
