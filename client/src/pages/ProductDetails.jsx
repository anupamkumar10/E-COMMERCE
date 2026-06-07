import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, Minus, Plus, Truck, RotateCcw, Shield } from 'lucide-react';
import api from '../utils/api';
import { addToCart } from '../store/slices/cartSlice';
import { formatPrice, getDiscount } from '../utils/helpers';
import ProductCard from '../components/products/ProductCard';
import toast from 'react-hot-toast';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [prodRes, relRes, revRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get(`/products/${id}/related`),
          api.get(`/products/${id}/reviews`),
        ]);
        setProduct(prodRes.data);
        setRelated(relRes.data);
        setReviews(revRes.data);
      } catch {
        toast.error('Product not found');
      }
      setLoading(false);
    };
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="pt-24 pb-16 section-padding">
        <div className="max-w-7xl mx-auto animate-pulse grid lg:grid-cols-2 gap-12">
          <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-2xl" />
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
            <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const discount = getDiscount(product.price, product.comparePrice);

  return (
    <div className="pt-24 pb-16 section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div
              className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 cursor-zoom-in"
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
            >
              <img
                src={product.images?.[selectedImage] || 'https://via.placeholder.com/600'}
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-300 ${zoom ? 'scale-150' : 'scale-100'}`}
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-accent-pink text-white font-bold rounded-lg">-{discount}%</span>
              )}
            </div>
            {product.images?.length > 1 && (
              <div className="flex gap-3 mt-4">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-xl overflow-hidden border-2 ${selectedImage === i ? 'border-primary-500' : 'border-transparent'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
            <p className="text-primary-500 font-medium uppercase tracking-wider mb-2">{product.brand}</p>
            <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-4">{product.name}</h1>
            <div className="flex items-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className={i < Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} />
              ))}
              <span className="text-gray-500">({product.numReviews} reviews)</span>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
              {product.comparePrice > product.price && (
                <span className="text-xl text-gray-400 line-through">{formatPrice(product.comparePrice)}</span>
              )}
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-4 mb-8">
              <span className="font-medium">Quantity:</span>
              <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-l-xl"><Minus size={18} /></button>
                <span className="px-6 font-semibold">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-r-xl"><Plus size={18} /></button>
              </div>
              <span className="text-sm text-gray-500">{product.stock} in stock</span>
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <button
                onClick={() => { dispatch(addToCart({ ...product, quantity })); toast.success('Added to cart!'); }}
                className="btn-primary flex items-center gap-2 flex-1 justify-center"
              >
                <ShoppingCart size={20} /> Add to Cart
              </button>
              <button className="p-3 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800">
                <Heart size={24} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
              {[{ icon: Truck, text: 'Free Shipping' }, { icon: RotateCcw, text: '30-Day Returns' }, { icon: Shield, text: '2-Year Warranty' }].map((item) => (
                <div key={item.text} className="text-center">
                  <item.icon size={24} className="mx-auto mb-2 text-primary-500" />
                  <p className="text-xs font-medium">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {reviews.length > 0 && (
          <section className="mb-20">
            <h2 className="font-display text-2xl font-bold mb-6">Customer Reviews</h2>
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r._id} className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold">{r.user?.name}</span>
                    <div className="flex">{[...Array(r.rating)].map((_, i) => <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />)}</div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">{r.comment}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
