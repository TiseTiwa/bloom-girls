import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../../services/api';

const Articles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchArticles = async () => {
    try {
      const { data } = await api.get('/admin/articles');
      setArticles(data.articles);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchArticles(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this article?')) return;
    try {
      await api.delete(`/admin/articles/${id}`);
      setArticles(articles.filter((a) => a._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Journal Articles</h1>
        <Link to="/admin/articles/new" className="px-4 py-2 bg-bloom-plum text-white text-sm rounded-lg hover:bg-bloom-plum/90">
          + New Article
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-400">Loading...</div>
        ) : articles.length === 0 ? (
          <div className="p-12 text-center text-gray-400">No articles yet</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {articles.map((article) => (
              <div key={article._id} className="p-5 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                <div className="flex-1 min-w-0 mr-4">
                  <h3 className="font-medium text-gray-900 truncate">{article.title}</h3>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="px-2 py-0.5 bg-bloom-cream rounded-full text-bloom-plum">{article.category}</span>
                    <span>{article.readingTime} min read</span>
                    <span className={article.published ? 'text-green-600' : 'text-gray-400'}>
                      {article.published ? 'Published' : 'Draft'}
                    </span>
                    <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link to={`/admin/articles/${article._id}`} className="text-sm text-bloom-mauve hover:text-bloom-plum">
                    Edit
                  </Link>
                  <button onClick={() => handleDelete(article._id)} className="text-sm text-red-400 hover:text-red-600">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Articles;
