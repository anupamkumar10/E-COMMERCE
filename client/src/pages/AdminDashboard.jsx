import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ShoppingBag, Users, Package, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../utils/api';
import { formatPrice } from '../utils/helpers';
import toast from 'react-hot-toast';

const COLORS = ['#8b5cf6', '#ec4899', '#3b82f6', '#06b6d4', '#f59e0b'];

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/orders/analytics'),
      api.get('/products?limit=100'),
      api.get('/orders'),
      api.get('/auth/users'),
    ]).then(([a, p, o, u]) => {
      setAnalytics(a.data);
      setProducts(p.data.products);
      setOrders(o.data);
      setUsers(u.data);
    }).catch(() => toast.error('Failed to load admin data'))
      .finally(() => setLoading(false));
  }, []);

  const stats = analytics ? [
    { label: 'Total Revenue', value: formatPrice(analytics.totalRevenue), icon: DollarSign, color: 'from-green-500 to-emerald-600' },
    { label: 'Total Orders', value: analytics.totalOrders, icon: ShoppingBag, color: 'from-blue-500 to-cyan-600' },
    { label: 'Total Products', value: analytics.totalProducts, icon: Package, color: 'from-purple-500 to-pink-600' },
    { label: 'Total Users', value: analytics.totalUsers, icon: Users, color: 'from-orange-500 to-red-600' },
  ] : [];

  const monthlyData = analytics ? Object.entries(analytics.monthlySales).map(([month, sales]) => ({ month, sales: Math.round(sales) })) : [];
  const statusData = analytics ? Object.entries(analytics.statusCounts).map(([name, value]) => ({ name, value })) : [];

  const handleDeleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
      toast.success('Product deleted');
    } catch { toast.error('Delete failed'); }
  };

  const handleUpdateOrderStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      setOrders(orders.map((o) => o._id === id ? { ...o, status } : o));
      toast.success('Status updated');
    } catch { toast.error('Update failed'); }
  };

  if (loading) {
    return (
      <div className="pt-24 pb-16 section-padding">
        <div className="max-w-7xl mx-auto animate-pulse">
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-64 mb-8" />
          <div className="grid grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map((i) => <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl" />)}
          </div>
        </div>
      </div>
    );
  }

  const tabs = ['overview', 'products', 'orders', 'users'];

  return (
    <div className="pt-24 pb-16 section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-4xl font-bold gradient-text">Admin Dashboard</h1>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <TrendingUp size={16} /> Live Analytics
          </div>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-xl font-medium capitalize whitespace-nowrap transition-colors ${tab === t ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
              {t}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-4`}>
                    <s.icon size={24} />
                  </div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-2xl font-bold">{s.value}</p>
                </motion.div>
              ))}
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
                <h3 className="font-semibold mb-4">Monthly Sales</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
                <h3 className="font-semibold mb-4">Order Status</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={statusData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                      {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {tab === 'products' && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="text-left p-4">Product</th>
                  <th className="text-left p-4">Brand</th>
                  <th className="text-left p-4">Price</th>
                  <th className="text-left p-4">Stock</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id} className="border-t border-gray-100 dark:border-gray-800">
                    <td className="p-4 flex items-center gap-3">
                      <img src={p.images?.[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      {p.name}
                    </td>
                    <td className="p-4">{p.brand}</td>
                    <td className="p-4">{formatPrice(p.price)}</td>
                    <td className="p-4">{p.stock}</td>
                    <td className="p-4">
                      <button onClick={() => handleDeleteProduct(p._id)} className="text-red-500 hover:underline text-xs">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="font-semibold">#{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-sm text-gray-500">{order.user?.name} - {formatPrice(order.totalPrice)}</p>
                </div>
                <select value={order.status} onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)} className="input-field w-auto">
                  {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}

        {tab === 'users' && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="text-left p-4">Name</th>
                  <th className="text-left p-4">Email</th>
                  <th className="text-left p-4">Role</th>
                  <th className="text-left p-4">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-t border-gray-100 dark:border-gray-800">
                    <td className="p-4">{u.name}</td>
                    <td className="p-4">{u.email}</td>
                    <td className="p-4"><span className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-600 rounded-full text-xs capitalize">{u.role}</span></td>
                    <td className="p-4 text-gray-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
