import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { formatPrice, getDiscount } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const discount = getDiscount(product.price, product.comparePrice);

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart({ ...product, quantity: 1 }));
    toast.success('Added to cart!');
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 dark:border-gray-800 transition-all duration-300"
    >
      <Link to={`/product/${product._id}`} className="block relative overflow-hidden">
        <div className="aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img
            src={product.images?.[0] || 'https://via.placeholder.com/400'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        </div>
        {discount > 0 && (
          <span className="absolute top-3 left-3 px-2 py-1 bg-accent-pink text-white text-xs font-bold rounded-lg">
            -{discount}%
          </span>
        )}
        {product.isTrending && (
          <span className="absolute top-3 right-3 px-2 py-1 bg-primary-600 text-white text-xs font-bold rounded-lg">
            Trending
          </span>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button onClick={handleAddToCart} className="p-3 bg-white rounded-full hover:bg-primary-500 hover:text-white transition-colors">
            <ShoppingCart size={20} />
          </button>
          <Link to={`/product/${product._id}`} className="p-3 bg-white rounded-full hover:bg-accent-pink hover:text-white transition-colors">
            <Heart size={20} />
          </Link>
        </div>
      </Link>
      <div className="p-4">
        <p className="text-xs text-primary-500 font-medium uppercase tracking-wider mb-1">{product.brand}</p>
        <Link to={`/product/${product._id}`}>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-primary-500 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className={i < Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} />
          ))}
          <span className="text-xs text-gray-500 ml-1">({product.numReviews})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
          {product.comparePrice > product.price && (
            <span className="text-sm text-gray-400 line-through">{formatPrice(product.comparePrice)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
