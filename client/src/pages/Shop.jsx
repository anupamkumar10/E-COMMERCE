import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { fetchProducts, fetchCategories } from '../store/slices/productSlice';
import ProductCard from '../components/products/ProductCard';
import { SkeletonGrid } from '../components/ui/Skeleton';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { products, categories, loading, page, pages, total } = useSelector((s) => s.products);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    sort: searchParams.get('sort') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    trending: searchParams.get('trending') || '',
    featured: searchParams.get('featured') || '',
    page: searchParams.get('page') || '1',
  });

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const params = {};
    Object.entries(filters).forEach(([k, v]) => { if (v) params[k] = v; });
    dispatch(fetchProducts(params));
  }, [dispatch, filters]);

  const updateFilter = (key, value) => {
    const updated = { ...filters, [key]: value, page: '1' };
    setFilters(updated);
    const sp = new URLSearchParams();
    Object.entries(updated).forEach(([k, v]) => { if (v) sp.set(k, v); });
    setSearchParams(sp);
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">Search</label>
        <input type="text" value={filters.search} onChange={(e) => updateFilter('search', e.target.value)} placeholder="Search..." className="input-field" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Category</label>
        <select value={filters.category} onChange={(e) => updateFilter('category', e.target.value)} className="input-field">
          <option value="">All Categories</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Sort By</label>
        <select value={filters.sort} onChange={(e) => updateFilter('sort', e.target.value)} className="input-field">
          <option value="">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium mb-2">Min Price</label>
          <input type="number" value={filters.minPrice} onChange={(e) => updateFilter('minPrice', e.target.value)} className="input-field" placeholder="0" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Max Price</label>
          <input type="number" value={filters.maxPrice} onChange={(e) => updateFilter('maxPrice', e.target.value)} className="input-field" placeholder="999" />
        </div>
      </div>
      <button onClick={() => { setFilters({ search: '', category: '', sort: '', minPrice: '', maxPrice: '', trending: '', featured: '', page: '1' }); setSearchParams({}); }} className="w-full py-2 text-sm text-primary-500 hover:underline">
        Clear Filters
      </button>
    </div>
  );

  return (
    <div className="pt-24 pb-16 section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-display text-4xl font-bold gradient-text mb-2">Shop All Products</h1>
          <p className="text-gray-500">{total} products found</p>
        </motion.div>

        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28 bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800">
              <h3 className="font-semibold mb-4 flex items-center gap-2"><SlidersHorizontal size={18} /> Filters</h3>
              <FilterPanel />
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700">
                <SlidersHorizontal size={18} /> Filters
              </button>
            </div>

            {loading ? <SkeletonGrid /> : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500">No products found</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {products.map((p) => <ProductCard key={p._id} product={p} />)}
                </div>
                {pages > 1 && (
                  <div className="flex justify-center gap-2 mt-12">
                    {[...Array(pages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => updateFilter('page', String(i + 1))}
                        className={`w-10 h-10 rounded-lg font-medium transition-colors ${page === i + 1 ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800 hover:bg-primary-100'}`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white dark:bg-gray-900 p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold">Filters</h3>
              <button onClick={() => setSidebarOpen(false)}><X size={24} /></button>
            </div>
            <FilterPanel />
          </div>
        </div>
      )}
    </div>
  );
}
