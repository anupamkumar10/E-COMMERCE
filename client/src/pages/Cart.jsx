import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { removeFromCart, updateQuantity } from '../store/slices/cartSlice';
import { formatPrice } from '../utils/helpers';

export default function Cart() {
  const dispatch = useDispatch();
  const { cartItems } = useSelector((s) => s.cart);

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const taxPrice = itemsPrice * 0.1;
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 pb-16 text-center section-padding">
        <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="btn-primary inline-block">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 section-padding">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-display text-4xl font-bold gradient-text mb-8">Shopping Cart</h1>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <motion.div key={item._id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
                <img src={item.images?.[0]} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
                <div className="flex-1">
                  <Link to={`/product/${item._id}`} className="font-semibold hover:text-primary-500">{item.name}</Link>
                  <p className="text-sm text-gray-500">{item.brand}</p>
                  <p className="font-bold mt-1">{formatPrice(item.price)}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => dispatch(removeFromCart(item._id))} className="text-red-500 hover:text-red-700"><Trash2 size={18} /></button>
                  <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg">
                    <button onClick={() => dispatch(updateQuantity({ id: item._id, quantity: Math.max(1, item.quantity - 1) }))} className="p-2"><Minus size={14} /></button>
                    <span className="px-3 text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity + 1 }))} className="p-2"><Plus size={14} /></button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 h-fit sticky top-28">
            <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{formatPrice(itemsPrice)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Tax (10%)</span><span>{formatPrice(taxPrice)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{shippingPrice === 0 ? 'FREE' : formatPrice(shippingPrice)}</span></div>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between font-bold text-lg">
                <span>Total</span><span className="text-primary-500">{formatPrice(totalPrice)}</span>
              </div>
            </div>
            <Link to="/checkout" className="btn-primary w-full text-center block mt-6">Proceed to Checkout</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
