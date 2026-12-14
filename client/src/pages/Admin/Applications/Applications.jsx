import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../../../services/api';

const statusColors = {
  pending: 'bg-yellow-50 text-yellow-700',
  'under-review': 'bg-blue-50 text-blue-700',
  approved: 'bg-green-50 text-green-700',
  rejected: 'bg-red-50 text-red-700',
  'more-info-required': 'bg-orange-50 text-orange-700',
  'invitation-sent': 'bg-purple-50 text-purple-700',
  joined: 'bg-emerald-50 text-emerald-700',
};

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const statusFilter = searchParams.get('status') || '';

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.set('status', statusFilter);
      if (search) params.set('search', search);
      params.set('page', searchParams.get('page') || '1');

      const { data } = await api.get(`/admin/applications?${params}`);
      setApplications(data.applications);
      setPagination(data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchApplications(); }, [statusFilter, searchParams.get('page')]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchApplications();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Applications</h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-0 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-bloom-mauve/30"
          />
          <button type="submit" className="px-4 py-2 bg-bloom-plum text-white text-sm rounded-lg hover:bg-bloom-plum/90 shrink-0">
            Search
          </button>
        </form>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['', 'pending', 'under-review', 'approved', 'rejected', 'more-info-required', 'invitation-sent', 'joined'].map((status) => (
          <button
            key={status}
            onClick={() => { searchParams.set('status', status); searchParams.delete('page'); setSearchParams(searchParams); }}
            className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${
              statusFilter === status
                ? 'bg-bloom-plum text-white border-bloom-plum'
                : 'bg-white text-gray-600 border-gray-200 hover:border-bloom-mauve'
            }`}
          >
            {status || 'All'}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-400">Loading...</div>
        ) : applications.length === 0 ? (
          <div className="p-12 text-center text-gray-400">No applications found</div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Email</th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Age</th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {applications.map((app) => (
                    <tr key={app._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">{app.preferredName || app.fullName}</td>
                      <td className="px-6 py-4 text-gray-600">{app.email}</td>
                      <td className="px-6 py-4 text-gray-600">{app.ageRange}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[app.status] || 'bg-gray-50 text-gray-600'}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <Link to={`/admin/applications/${app._id}`} className="text-bloom-mauve hover:text-bloom-plum text-sm font-medium">
                          View →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card Layout */}
            <div className="md:hidden divide-y divide-gray-100">
              {applications.map((app) => (
                <Link
                  key={app._id}
                  to={`/admin/applications/${app._id}`}
                  className="block p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{app.preferredName || app.fullName}</p>
                      <p className="text-xs text-gray-500 truncate">{app.email}</p>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0 ${statusColors[app.status] || 'bg-gray-50 text-gray-600'}`}>
                      {app.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>{app.ageRange}</span>
                    <span>·</span>
                    <span>{new Date(app.createdAt).toLocaleDateString()}</span>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => { searchParams.set('page', page); setSearchParams(searchParams); }}
              className={`w-8 h-8 rounded-lg text-sm ${
                pagination.page === page
                  ? 'bg-bloom-plum text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Applications;
