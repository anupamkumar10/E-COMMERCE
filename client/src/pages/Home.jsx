import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Sparkles, Truck, Shield, Headphones, Zap } from 'lucide-react';
import { fetchProducts, fetchCategories } from '../store/slices/productSlice';
import ProductCard from '../components/products/ProductCard';
import { SkeletonGrid } from '../components/ui/Skeleton';

const testimonials = [
  { name: 'Sarah Johnson', role: 'Fashion Enthusiast', text: 'ShopVerse has completely transformed my shopping experience. Premium quality and lightning-fast delivery!', avatar: 'SJ', rating: 5 },
  { name: 'Michael Chen', role: 'Tech Reviewer', text: 'The best e-commerce platform I have used. Beautiful UI, great products, and excellent customer service.', avatar: 'MC', rating: 5 },
  { name: 'Emily Davis', role: 'Lifestyle Blogger', text: 'I love the curated collections and exclusive deals. ShopVerse feels like shopping at Apple and Nike combined!', avatar: 'ED', rating: 5 },
];

const features = [
  { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100' },
  { icon: Shield, title: 'Secure Payment', desc: '100% protected checkout' },
  { icon: Headphones, title: '24/7 Support', desc: 'Dedicated customer care' },
  { icon: Zap, title: 'Fast Delivery', desc: 'Same-day in select areas' },
];

export default function Home() {
  const dispatch = useDispatch();
  const { products, categories, loading } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchProducts({ trending: true, limit: 8 }));
    dispatch(fetchCategories());
  }, [dispatch]);

  const trending = products.filter((p) => p.isTrending).slice(0, 8);
  const featured = products.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white text-sm mb-6">
              <Sparkles size={16} /> New Collection 2026
            </motion.div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              Shop the
              <span className="block gradient-text bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 bg-clip-text text-transparent">
                Future
              </span>
            </h1>
            <p className="text-lg text-white/80 mb-8 max-w-lg">
              Discover premium products from world-class brands. Experience shopping reimagined with AI-powered recommendations and seamless checkout.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary flex items-center gap-2">
                Explore Now <ArrowRight size={20} />
              </Link>
              <Link to="/shop?featured=true" className="btn-secondary">View Featured</Link>
            </div>
            <div className="flex gap-8 mt-12">
              {[{ n: '10K+', l: 'Products' }, { n: '50K+', l: 'Customers' }, { n: '99%', l: 'Satisfaction' }].map((s) => (
                <div key={s.l}>
                  <p className="text-3xl font-bold text-white">{s.n}</p>
                  <p className="text-white/60 text-sm">{s.l}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="relative hidden lg:block">
            <div className="relative w-full aspect-square">
              <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800" alt="Hero" className="w-full h-full object-cover" />
              </motion.div>
              <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -bottom-6 -left-6 w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white/20">
                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300" alt="Product" className="w-full h-full object-cover" />
              </motion.div>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -top-4 -right-4 glass px-6 py-4 rounded-2xl text-white">
                <p className="text-2xl font-bold">50% OFF</p>
                <p className="text-sm opacity-80">Summer Sale</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="flex items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-pink flex items-center justify-center text-white">
                <f.icon size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold gradient-text mb-4">Shop by Category</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">Explore our curated collections across premium categories</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <motion.div key={cat._id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} viewport={{ once: true }}>
                <Link to={`/shop?category=${cat._id}`} className="group block relative rounded-2xl overflow-hidden aspect-square card-hover">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                    <span className="text-white font-semibold">{cat.name}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Banner */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-primary-600 via-purple-600 to-accent-pink p-8 md:p-16">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItMnptMC0yMHYyaC0ydi0yaDJ6bTAgMjB2LTJoMnYyaC0yem0tMjB2LTJoMnYyaC0yem0wLTIwaDJ2MmgtMnptMjAgMjBoMnYyaC0ydi0yem0tMjB2MmgtMnYtMmgyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <p className="text-white/80 text-sm font-medium uppercase tracking-wider mb-2">Limited Time Offer</p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Up to 50% Off</h2>
                <p className="text-white/80 max-w-md">Exclusive deals on premium brands. Don't miss out on our biggest sale of the season.</p>
              </div>
              <Link to="/shop" className="px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-xl whitespace-nowrap">
                Shop the Sale
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-display text-4xl font-bold gradient-text mb-2">Trending Now</h2>
              <p className="text-gray-500">Most popular products this week</p>
            </div>
            <Link to="/shop?trending=true" className="text-primary-500 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowRight size={18} />
            </Link>
          </div>
          {loading ? <SkeletonGrid count={4} /> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(trending.length ? trending : products).slice(0, 8).map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Collections */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold gradient-text mb-4">Featured Collections</h2>
            <p className="text-gray-500">Handpicked premium selections</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Tech Essentials', desc: 'Latest gadgets & devices', img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800', link: '/shop?category=electronics' },
              { title: 'Street Style', desc: 'Urban fashion & sneakers', img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800', link: '/shop?category=fashion' },
            ].map((col, i) => (
              <motion.div key={col.title} initial={{ opacity: 0, x: i ? 50 : -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="group relative rounded-3xl overflow-hidden h-80 card-hover">
                <img src={col.img} alt={col.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-3xl font-display font-bold text-white mb-2">{col.title}</h3>
                  <p className="text-white/70 mb-4">{col.desc}</p>
                  <Link to={col.link} className="inline-flex items-center gap-2 text-white font-semibold hover:gap-3 transition-all">
                    Explore <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold gradient-text mb-4">What Our Customers Say</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-pink flex items-center justify-center text-white font-bold">{t.avatar}</div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{t.name}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-4xl font-bold gradient-text mb-4">Stay in the Loop</h2>
            <p className="text-gray-500 mb-8">Subscribe for exclusive deals, new arrivals, and insider access.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="Enter your email" className="input-field flex-1" />
              <button type="submit" className="btn-primary whitespace-nowrap">Subscribe</button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
