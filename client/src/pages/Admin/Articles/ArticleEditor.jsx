import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../services/api';

const CATEGORIES = [
  'Faith & Spirituality',
  'Identity & Self-Worth',
  'Relationships',
  'Mental Health & Healing',
  'Growth & Purpose',
  'Community Stories',
  'Creative Expression',
  'Seasonal Reflections',
];

const ArticleEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = id && id !== 'new';
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    title: '',
    excerpt: '',
    body: '',
    category: CATEGORIES[0],
    author: 'Bloom Girls Team',
    featuredImage: '',
    published: false,
    seoTitle: '',
    seoDescription: '',
  });

  useEffect(() => {
    if (isEdit) {
      api.get(`/admin/articles/${id}`).then(({ data }) => {
        const a = data.article;
        setForm({
          title: a.title || '',
          excerpt: a.excerpt || '',
          body: a.body || '',
          category: a.category || CATEGORIES[0],
          author: a.author || '',
          featuredImage: a.featuredImage || '',
          published: a.published || false,
          seoTitle: a.seoTitle || '',
          seoDescription: a.seoDescription || '',
        });
      }).catch(() => setError('Could not load article'));
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (isEdit) {
        await api.put(`/admin/articles/${id}`, form);
      } else {
        await api.post('/admin/articles', form);
      }
      navigate('/admin/articles');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save article');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      const { data } = await api.post('/upload', formData);
      setForm((f) => ({ ...f, featuredImage: data.url }));
    } catch {
      setError('Image upload failed');
    }
  };

  return (
    <div className="max-w-3xl">
      <button onClick={() => navigate('/admin/articles')} className="text-sm text-gray-500 hover:text-gray-700 mb-4">
        ← Back to Articles
      </button>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">
        {isEdit ? 'Edit Article' : 'New Article'}
      </h1>

      {error && <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input name="title" value={form.title} onChange={handleChange} required
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-bloom-mauve focus:border-bloom-mauve" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select name="category" value={form.category} onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-bloom-mauve">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
            <input name="author" value={form.author} onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-bloom-mauve" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt</label>
          <textarea name="excerpt" value={form.excerpt} onChange={handleChange} rows={2}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-bloom-mauve" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Body</label>
          <textarea name="body" value={form.body} onChange={handleChange} rows={16}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-bloom-mauve"
            placeholder="Write your article here. Use # for headings, > for quotes, blank lines for paragraphs." />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Featured Image</label>
          <div className="flex items-center gap-3">
            <input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm" />
            {form.featuredImage && (
              <img src={form.featuredImage} alt="" className="w-16 h-16 rounded object-cover" />
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">SEO Title (optional)</label>
            <input name="seoTitle" value={form.seoTitle} onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-bloom-mauve" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">SEO Description (optional)</label>
            <input name="seoDescription" value={form.seoDescription} onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-bloom-mauve" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" name="published" id="published" checked={form.published} onChange={handleChange}
            className="rounded border-gray-300 text-bloom-mauve focus:ring-bloom-mauve" />
          <label htmlFor="published" className="text-sm text-gray-700">Published</label>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving}
            className="px-6 py-2 bg-bloom-plum text-white text-sm rounded-lg hover:bg-bloom-plum/90 disabled:opacity-50">
            {saving ? 'Saving...' : isEdit ? 'Update Article' : 'Create Article'}
          </button>
          <button type="button" onClick={() => navigate('/admin/articles')}
            className="px-6 py-2 border border-gray-200 text-sm rounded-lg hover:bg-gray-50">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ArticleEditor;
