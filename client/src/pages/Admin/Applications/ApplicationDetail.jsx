import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../services/api';

const statusColors = {
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  'under-review': 'bg-blue-50 text-blue-700 border-blue-200',
  approved: 'bg-green-50 text-green-700 border-green-200',
  rejected: 'bg-red-50 text-red-700 border-red-200',
  'more-info-required': 'bg-orange-50 text-orange-700 border-orange-200',
  'invitation-sent': 'bg-purple-50 text-purple-700 border-purple-200',
  joined: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const ApplicationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState('');
  const [adminNotes, setAdminNotes] = useState('');

  const fetchApplication = async () => {
    try {
      const { data } = await api.get(`/admin/applications/${id}`);
      setApplication(data.application);
      setAdminNotes(data.application.adminNotes || '');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchApplication(); }, [id]);

  const handleAction = async (action) => {
    setActionLoading(action);
    try {
      await api.put(`/admin/applications/${id}/${action}`, { adminNotes });
      await fetchApplication();
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading('');
    }
  };

  if (loading) return <div className="p-12 text-center text-gray-400">Loading...</div>;
  if (!application) return <div className="p-12 text-center text-gray-400">Application not found</div>;

  // Use preferredName if available, fall back to fullName for older applications
  const displayName = application.preferredName || application.fullName || 'No name';

  return (
    <div className="max-w-3xl">
      <button onClick={() => navigate('/admin/applications')} className="text-sm text-bloom-mauve hover:text-bloom-plum mb-6 inline-block">
        ← Back to Applications
      </button>

      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{displayName}</h1>
            <p className="text-gray-500 mt-1">{application.email}</p>
          </div>
          <span className={`text-xs px-3 py-1.5 rounded-full font-medium border ${statusColors[application.status] || 'bg-gray-50 text-gray-600'}`}>
            {application.status}
          </span>
        </div>

        {/* Basic Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-xs text-gray-400 uppercase tracking-wider">Age Range</label>
            <p className="text-gray-900 mt-1">{application.ageRange}</p>
          </div>
          {application.phoneContact && (
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wider">Phone Contact</label>
              <p className="text-gray-900 mt-1">{application.phoneContact}</p>
            </div>
          )}
          <div>
            <label className="text-xs text-gray-400 uppercase tracking-wider">Resides in Lagos</label>
            <p className="text-gray-900 mt-1">{application.residesInLagos === 'yes' ? 'Yes' : application.residesInLagos === 'no' ? 'No' : application.country || '—'}</p>
          </div>
          {application.areaOrNeighbourhood && (
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wider">Area / Neighbourhood</label>
              <p className="text-gray-900 mt-1">{application.areaOrNeighbourhood}</p>
            </div>
          )}
          {/* Legacy country field for old applications */}
          {!application.residesInLagos && application.country && (
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wider">Country</label>
              <p className="text-gray-900 mt-1">{application.country}</p>
            </div>
          )}
          <div>
            <label className="text-xs text-gray-400 uppercase tracking-wider">Applied</label>
            <p className="text-gray-900 mt-1">{new Date(application.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          {application.reviewedAt && (
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wider">Reviewed</label>
              <p className="text-gray-900 mt-1">{new Date(application.reviewedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          )}
        </div>

        {/* Reason to Join */}
        <div className="mb-6">
          <label className="text-xs text-gray-400 uppercase tracking-wider">Reason to Join</label>
          <p className="text-gray-900 mt-2 leading-relaxed">{application.reasonToJoin}</p>
        </div>

        {/* Interests */}
        <div className="mb-6">
          <label className="text-xs text-gray-400 uppercase tracking-wider">Interests</label>
          <div className="flex flex-wrap gap-2 mt-2">
            {application.interests?.map((interest) => (
              <span key={interest} className="text-xs px-3 py-1 bg-bloom-cream text-bloom-plum rounded-full">
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* How did you hear */}
        {application.howDidYouHear && (
          <div className="mb-6">
            <label className="text-xs text-gray-400 uppercase tracking-wider">How Did You Hear About Us</label>
            <p className="text-gray-900 mt-2">{application.howDidYouHear}</p>
          </div>
        )}
      </div>

      {/* Volunteering Section */}
      {(application.volunteerInterest || application.talentsOrSkills || (application.volunteerAreas && application.volunteerAreas.length > 0) || application.skillsToLearn) && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Talents, Skills & Volunteering</h2>

          {application.volunteerInterest && (
            <div className="mb-4">
              <label className="text-xs text-gray-400 uppercase tracking-wider">Volunteer Interest</label>
              <p className="text-gray-900 mt-2">{application.volunteerInterest}</p>
            </div>
          )}

          {application.talentsOrSkills && (
            <div className="mb-4">
              <label className="text-xs text-gray-400 uppercase tracking-wider">Talents & Skills</label>
              <p className="text-gray-900 mt-2 leading-relaxed">{application.talentsOrSkills}</p>
            </div>
          )}

          {application.volunteerAreas && application.volunteerAreas.length > 0 && (
            <div className="mb-4">
              <label className="text-xs text-gray-400 uppercase tracking-wider">Volunteer Areas</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {application.volunteerAreas.map((area) => (
                  <span key={area} className="text-xs px-3 py-1 bg-purple-50 text-purple-700 rounded-full">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          )}

          {application.skillsToLearn && (
            <div className="mb-4">
              <label className="text-xs text-gray-400 uppercase tracking-wider">Skills to Learn</label>
              <p className="text-gray-900 mt-2 leading-relaxed">{application.skillsToLearn}</p>
            </div>
          )}
        </div>
      )}

      {/* Admin Notes & Actions */}
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Admin Notes & Actions</h2>

        <textarea
          value={adminNotes}
          onChange={(e) => setAdminNotes(e.target.value)}
          rows={4}
          placeholder="Add private notes about this application..."
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-bloom-mauve/30 resize-none mb-4"
        />

        <div className="flex flex-wrap gap-3">
          {['pending', 'under-review', 'more-info-required'].includes(application.status) && (
            <>
              <button
                onClick={() => handleAction('approve')}
                disabled={!!actionLoading}
                className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {actionLoading === 'approve' ? 'Approving...' : 'Approve'}
              </button>
              <button
                onClick={() => handleAction('reject')}
                disabled={!!actionLoading}
                className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                {actionLoading === 'reject' ? 'Rejecting...' : 'Reject'}
              </button>
              <button
                onClick={() => handleAction('request-info')}
                disabled={!!actionLoading}
                className="px-4 py-2 bg-orange-500 text-white text-sm rounded-lg hover:bg-orange-600 disabled:opacity-50"
              >
                {actionLoading === 'request-info' ? 'Sending...' : 'Request More Info'}
              </button>
            </>
          )}
          {application.status === 'approved' && (
            <button
              onClick={() => handleAction('send-invitation')}
              disabled={!!actionLoading}
              className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 disabled:opacity-50"
            >
              {actionLoading === 'send-invitation' ? 'Sending...' : 'Send Invitation'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetail;
