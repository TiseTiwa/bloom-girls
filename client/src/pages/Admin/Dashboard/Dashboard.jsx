import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../../services/api';
import {
  HiOutlineUserGroup,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineMail,
  HiOutlineDocumentText,
  HiOutlineCalendar,
} from 'react-icons/hi';

const StatCard = ({ icon: Icon, label, value, color, to }) => (
  <Link to={to} className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition-all">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-2xl font-semibold text-gray-900">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  </Link>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/overview')
      .then((res) => setData(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-gray-400">Loading...</div>
      </div>
    );
  }

  const stats = data?.stats || {};

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back. Here's what's happening.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={HiOutlineUserGroup}
          label="Total Applications"
          value={stats.totalApplications || 0}
          color="bg-bloom-lavender-bg text-bloom-plum"
          to="/admin/applications"
        />
        <StatCard
          icon={HiOutlineClock}
          label="Pending Review"
          value={stats.pendingApplications || 0}
          color="bg-yellow-50 text-yellow-600"
          to="/admin/applications?status=pending"
        />
        <StatCard
          icon={HiOutlineCheckCircle}
          label="Approved"
          value={stats.approvedApplications || 0}
          color="bg-green-50 text-green-600"
          to="/admin/applications?status=approved"
        />
        <StatCard
          icon={HiOutlineMail}
          label="New Messages"
          value={stats.newContacts || 0}
          color="bg-bloom-dusty-rose/20 text-bloom-plum"
          to="/admin/contacts"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
            <Link to="/admin/applications" className="text-sm text-bloom-mauve hover:text-bloom-plum">
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {data?.recentApplications?.length > 0 ? (
              data.recentApplications.map((app) => (
                <Link
                  key={app._id}
                  to={`/admin/applications/${app._id}`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{app.fullName}</p>
                    <p className="text-xs text-gray-500">{app.email}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    app.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                    app.status === 'approved' ? 'bg-green-50 text-green-700' :
                    app.status === 'rejected' ? 'bg-red-50 text-red-700' :
                    'bg-gray-50 text-gray-600'
                  }`}>
                    {app.status}
                  </span>
                </Link>
              ))
            ) : (
              <p className="text-sm text-gray-400 text-center py-4">No applications yet</p>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Content Overview</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <HiOutlineDocumentText className="w-5 h-5 text-bloom-mauve" />
                <span className="text-sm text-gray-700">Published Articles</span>
              </div>
              <span className="text-lg font-semibold text-gray-900">{stats.publishedArticles || 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <HiOutlineCalendar className="w-5 h-5 text-bloom-mauve" />
                <span className="text-sm text-gray-700">Published Activities</span>
              </div>
              <span className="text-lg font-semibold text-gray-900">{stats.publishedActivities || 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <HiOutlineXCircle className="w-5 h-5 text-red-400" />
                <span className="text-sm text-gray-700">Rejected Applications</span>
              </div>
              <span className="text-lg font-semibold text-gray-900">{stats.rejectedApplications || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
