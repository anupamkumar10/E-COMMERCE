import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function Profile() {
  const { userInfo } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userInfo) setForm({ name: userInfo.name || '', email: userInfo.email || '', phone: userInfo.phone || '' });
  }, [userInfo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.put('/auth/profile', form);
      localStorage.setItem('userInfo', JSON.stringify(data));
      toast.success('Profile updated!');
    } catch {
      toast.error('Update failed');
    }
    setLoading(false);
  };

  return (
    <div className="pt-24 pb-16 section-padding">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-display text-4xl font-bold gradient-text mb-8">My Profile</h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-accent-pink flex items-center justify-center text-white text-2xl font-bold">
              {userInfo?.name?.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-semibold">{userInfo?.name}</h2>
              <p className="text-gray-500">{userInfo?.email}</p>
              <span className="inline-block mt-1 px-2 py-0.5 bg-primary-100 dark:bg-primary-900 text-primary-600 text-xs rounded-full capitalize">{userInfo?.role}</span>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
