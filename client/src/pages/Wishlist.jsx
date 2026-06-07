import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import api from '../utils/api';
import ProductCard from '../components/products/ProductCard';
import { SkeletonGrid } from '../components/ui/Skeleton';

export default function Wishlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      api.get('/auth/wishlist')
        .then(({ data }) => setItems(data))
        .catch(() => setItems([]))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  if (!localStorage.getItem('userInfo')) {
    return (
      <div className="pt-32 pb-16 text-center section-padding">
        <Heart size={64} className="mx-auto text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Sign in to view wishlist</h2>
        <Link to="/login" className="btn-primary inline-block mt-4">Sign In</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 section-padding">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-display text-4xl font-bold gradient-text mb-8">My Wishlist</h1>
        {loading ? <SkeletonGrid count={4} /> : items.length === 0 ? (
          <div className="text-center py-16">
            <Heart size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">Your wishlist is empty</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
