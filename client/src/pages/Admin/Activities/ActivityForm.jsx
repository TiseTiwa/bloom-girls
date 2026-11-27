import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../services/api';

const categories = [
  'Bible Study', 'Prayer Circle', 'Worship Night', 'Book Club',
  'Creative Workshop', 'Mentorship', 'Community Service', 'Retreat',
  'Conference', 'Wellness', 'Fellowship', 'Skill Building',
  'Discussion Group', 'Other',
];

const ActivityForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Bible Study',
    format: 'online',
    date: '',
    time: '',
    location: '',
    coverImage: '',
    featured: false,
    published: false,
  });

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      api.get(`/admin/activities/${id}`)
        .then(({ data }) => {
          const a = data.activity;
          setForm({
            title: a.title || '',
            description: a.description || '',
            category: a.category || 'Bible Study',
            format: a.format || 'online',
            date: a.date ? new Date(a.date).toISOString().split('T')[0] : '',
            time: a.time || '',
            location: a.location || '',
            coverImage: a.coverImage || '',
            featured: a.featured || false,
            published: a.published || false,
          });
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    try {
      const { data } = await api.post('/upload', fd);
      setForm((prev) => ({ ...prev, coverImage: data.url }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isEdit) {
        await api.put(`/admin/activities/${id}`, form);
      } else {
        await api.post('/admin/activities', form);
      }
      navigate('/admin/activities');
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-12 text-center text-gray-400">Loading...</div>;

  return (
    <div className="max-w-3xl">
      <button onClick={() => navigate('/admin/activities')} className="text-sm text-bloom-mauve hover:text-bloom-plum mb-6 inline-block">
        ← Back to Activities
      </button>

      <h1 className="text-2xl font-semibold text-gray-900 mb-6">
        {isEdit ? 'Edit Activity' : 'New Activity'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input name="title" value={form.title} onChange={handleChange} required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-bloom-mauve/30" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select name="category" value={form.category} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-bloom-mauve/30 bg-white">
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Format</label>
              <select name="format" value={form.format} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-bloom-mauve/30 bg-white">
                <option value="online">Online</option>
                <option value="in-person">In Person</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input type="date" name="date" value={form.date} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-bloom-mauve/30" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input name="time" value={form.time} onChange={handleChange} placeholder="e.g. 7:00 PM WAT"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-bloom-mauve/30" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location / Link</label>
            <input name="location" value={form.location} onChange={handleChange} placeholder="Venue or meeting link"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-bloom-mauve/30" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={6} required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-bloom-mauve/30 resize-y" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image</label>
            {form.coverImage && (
              <img src={form.coverImage} alt="Cover" className="w-32 h-20 object-cover rounded-lg mb-2" />
            )}
            <input type="file" accept="image/*" onChange={handleImageUpload}
              className="text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-bloom-cream file:text-bloom-plum file:text-sm" />
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2">
              <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange}
                className="rounded border-gray-300 text-bloom-plum focus:ring-bloom-mauve" />
              <span className="text-sm text-gray-700">Featured</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" name="published" checked={form.published} onChange={handleChange}
                className="rounded border-gray-300 text-bloom-plum focus:ring-bloom-mauve" />
              <span className="text-sm text-gray-700">Published</span>
            </label>
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" disabled={saving}
            className="px-6 py-2.5 bg-bloom-plum text-white text-sm rounded-lg hover:bg-bloom-plum/90 disabled:opacity-50">
            {saving ? 'Saving...' : isEdit ? 'Update Activity' : 'Create Activity'}
          </button>
          <button type="button" onClick={() => navigate('/admin/activities')}
            className="px-6 py-2.5 border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ActivityForm;
