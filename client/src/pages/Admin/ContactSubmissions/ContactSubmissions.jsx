import { useState, useEffect } from 'react';
import api from '../../../services/api';
import { HiOutlineMail, HiOutlineEye, HiOutlineReply, HiOutlineArchive, HiOutlineX, HiOutlineArrowLeft } from 'react-icons/hi';

const statusStyles = {
  new: 'bg-blue-100 text-blue-700',
  read: 'bg-yellow-100 text-yellow-700',
  replied: 'bg-green-100 text-green-700',
  archived: 'bg-gray-100 text-gray-500',
};

const ContactSubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const fetchSubmissions = () => {
    setLoading(true);
    const params = filter !== 'all' ? { status: filter } : {};
    api
      .get('/admin/contacts', { params })
      .then((res) => setSubmissions(res.data.contacts || res.data || []))
      .catch(() => setSubmissions([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchSubmissions();
  }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/admin/contacts/${id}`, { status });
      fetchSubmissions();
      if (selected?._id === id) setSelected({ ...selected, status });
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

  // On mobile, show either the list OR the detail — not both
  const showDetail = !!selected;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Messages</h1>
          <p className="text-sm text-gray-500 mt-1">Contact form submissions</p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {['all', 'new', 'read', 'replied', 'archived'].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                filter === s
                  ? 'bg-bloom-plum text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16">
          <div className="inline-block w-8 h-8 border-2 border-bloom-dusty-rose/30 border-t-bloom-dusty-rose rounded-full animate-spin" />
        </div>
      ) : submissions.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <HiOutlineMail className="w-12 h-12 mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">No messages found</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-4">
          {/* List — hidden on mobile when a message is selected */}
          <div className={`space-y-2 ${showDetail ? 'hidden lg:block' : ''}`}>
            {submissions.map((sub) => (
              <button
                key={sub._id}
                onClick={() => {
                  setSelected(sub);
                  if (sub.status === 'new') updateStatus(sub._id, 'read');
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selected?._id === sub._id
                    ? 'border-bloom-mauve bg-bloom-lavender-bg/10'
                    : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="font-medium text-gray-900 text-sm">{sub.name}</p>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-medium uppercase shrink-0 ${
                      statusStyles[sub.status] || statusStyles.new
                    }`}
                  >
                    {sub.status}
                  </span>
                </div>
                <p className="text-xs text-gray-600 font-medium mb-1 truncate">{sub.subject}</p>
                <p className="text-xs text-gray-400 line-clamp-1">{sub.message}</p>
                <p className="text-[10px] text-gray-400 mt-2">{formatDate(sub.createdAt)}</p>
              </button>
            ))}
          </div>

          {/* Detail */}
          {selected ? (
            <div className="bg-white rounded-xl border border-gray-100 p-5 sm:p-6 lg:sticky lg:top-4">
              {/* Back button on mobile */}
              <button
                onClick={() => setSelected(null)}
                className="lg:hidden flex items-center gap-1.5 text-sm text-bloom-mauve mb-4"
              >
                <HiOutlineArrowLeft className="w-4 h-4" />
                Back to messages
              </button>

              <div className="flex items-start justify-between mb-4">
                <div className="min-w-0">
                  <h3 className="font-medium text-gray-900">{selected.name}</h3>
                  <a
                    href={`mailto:${selected.email}`}
                    className="text-sm text-bloom-mauve hover:underline break-all"
                  >
                    {selected.email}
                  </a>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="text-gray-400 hover:text-gray-600 hidden lg:block"
                >
                  <HiOutlineX className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4">
                <p className="text-xs text-gray-400 mb-1">Subject</p>
                <p className="text-sm font-medium text-gray-800">{selected.subject}</p>
              </div>

              <div className="mb-6">
                <p className="text-xs text-gray-400 mb-1">Message</p>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {selected.message}
                </p>
              </div>

              <p className="text-[10px] text-gray-400 mb-4">
                Received: {formatDate(selected.createdAt)}
              </p>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                <a
                  href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                  onClick={() => updateStatus(selected._id, 'replied')}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-bloom-dusty-rose text-white rounded-lg text-xs font-medium hover:bg-bloom-mauve transition-colors"
                >
                  <HiOutlineReply className="w-4 h-4" />
                  Reply
                </a>
                {selected.status !== 'read' && (
                  <button
                    onClick={() => updateStatus(selected._id, 'read')}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors"
                  >
                    <HiOutlineEye className="w-4 h-4" />
                    Mark Read
                  </button>
                )}
                <button
                  onClick={() => updateStatus(selected._id, 'archived')}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors"
                >
                  <HiOutlineArchive className="w-4 h-4" />
                  Archive
                </button>
              </div>
            </div>
          ) : (
            <div className="hidden lg:flex items-center justify-center bg-white rounded-xl border border-gray-100 p-12">
              <div className="text-center">
                <HiOutlineMail className="w-10 h-10 mx-auto text-gray-300 mb-2" />
                <p className="text-sm text-gray-400">Select a message to view</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ContactSubmissions;
