import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../../services/api';

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await api.get('/admin/activities');
        setActivities(data.data || []);
      } catch (err) {
        console.error('Failed to fetch activities', err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this activity?')) return;
    try {
      await api.delete(`/admin/activities/${id}`);
      setActivities((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      console.error('Failed to delete', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-bloom-lavender border-t-bloom-plum rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-heading text-bloom-plum">Activities</h1>
          <p className="text-sm text-bloom-cocoa mt-1">
            {activities.length} activit{activities.length !== 1 ? 'ies' : 'y'}
          </p>
        </div>
        <Link
          to="/admin/activities/new"
          className="btn-primary text-sm px-5 py-2.5 self-start"
        >
          + New Activity
        </Link>
      </div>

      {activities.length === 0 ? (
        <div className="text-center py-16 text-bloom-cocoa/60">
          <p className="text-lg mb-2">No activities yet.</p>
          <Link to="/admin/activities/new" className="text-bloom-mauve underline text-sm">
            Create your first activity
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {activities.map((activity) => (
            <div
              key={activity._id}
              className="bg-white rounded-xl border border-bloom-rose-border p-5 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-bloom-plum truncate">
                  {activity.title}
                </h3>
                <p className="text-xs text-bloom-cocoa/60 mt-1">
                  {activity.category} · {activity.format} ·{' '}
                  {activity.featured ? '⭐ Featured' : ''}{' '}
                  {new Date(activity.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`px-3 py-1 text-xs rounded-full font-medium ${
                    activity.status === 'published'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {activity.status}
                </span>
                <Link
                  to={`/admin/activities/${activity._id}`}
                  className="text-sm text-bloom-mauve hover:text-bloom-plum"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(activity._id)}
                  className="text-sm text-red-400 hover:text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Activities;
