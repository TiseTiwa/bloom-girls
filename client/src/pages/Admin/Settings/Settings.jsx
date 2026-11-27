import { useState, useEffect } from 'react';
import api from '../../../services/api';
import { HiOutlineSave, HiOutlineRefresh } from 'react-icons/hi';

const tabs = [
  { id: 'hero', label: 'Hero' },
  { id: 'brand', label: 'Brand' },
  { id: 'welcome', label: 'Welcome Letter' },
  { id: 'contact', label: 'Contact Info' },
  { id: 'social', label: 'Social Links' },
  { id: 'guidelines', label: 'Guidelines' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'membership', label: 'Membership Email' },
  { id: 'seo', label: 'SEO' },
];

const Settings = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('hero');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api
      .get('/admin/settings')
      .then((res) => setSettings(res.data))
      .catch(() => alert('Failed to load settings'))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      const res = await api.put('/admin/settings', settings);
      setSettings(res.data);
      setMessage('Settings saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const update = (path, value) => {
    setSettings((prev) => {
      const copy = JSON.parse(JSON.stringify(prev));
      const keys = path.split('.');
      let obj = copy;
      for (let i = 0; i < keys.length - 1; i++) {
        if (!obj[keys[i]]) obj[keys[i]] = {};
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return copy;
    });
  };

  const Field = ({ label, path, type = 'text', rows, hint }) => {
    const keys = path.split('.');
    let val = settings;
    for (const k of keys) val = val?.[k];
    val = val || '';

    return (
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        {rows ? (
          <textarea
            value={val}
            onChange={(e) => update(path, e.target.value)}
            rows={rows}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-bloom-dusty-rose/30 focus:border-bloom-dusty-rose"
          />
        ) : (
          <input
            type={type}
            value={val}
            onChange={(e) => update(path, e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-bloom-dusty-rose/30 focus:border-bloom-dusty-rose"
          />
        )}
        {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="text-center py-16">
        <div className="inline-block w-8 h-8 border-2 border-bloom-dusty-rose/30 border-t-bloom-dusty-rose rounded-full animate-spin" />
      </div>
    );
  }

  if (!settings) {
    return <p className="text-center text-gray-500 py-16">Could not load settings.</p>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Website Settings</h1>
          <p className="text-sm text-gray-500 mt-1">Manage all website content</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2 bg-bloom-dusty-rose text-white rounded-lg text-sm font-medium hover:bg-bloom-mauve transition-colors disabled:opacity-50"
        >
          {saving ? (
            <HiOutlineRefresh className="w-4 h-4 animate-spin" />
          ) : (
            <HiOutlineSave className="w-4 h-4" />
          )}
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {message && (
        <div
          className={`mb-4 p-3 rounded-lg text-sm ${
            message.includes('success')
              ? 'bg-green-50 text-green-700'
              : 'bg-red-50 text-red-700'
          }`}
        >
          {message}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 mb-6 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-bloom-plum text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        {activeTab === 'hero' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Hero Section</h3>
            <Field label="Title" path="hero.title" />
            <Field label="Subtitle" path="hero.subtitle" rows={2} />
            <Field label="CTA Text" path="hero.ctaText" />
            <Field label="CTA Link" path="hero.ctaLink" />
            <Field label="Background Image URL" path="hero.backgroundImage" hint="Leave empty for default gradient" />
          </div>
        )}

        {activeTab === 'brand' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Brand Information</h3>
            <Field label="Tagline" path="brand.tagline" />
            <Field label="Purpose" path="brand.purpose" rows={3} />
            <Field label="Vision" path="brand.vision" rows={3} />
            <Field label="Description" path="brand.description" rows={3} />
          </div>
        )}

        {activeTab === 'welcome' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Welcome Letter</h3>
            <Field label="Title" path="welcomeLetter.title" />
            <Field label="Body" path="welcomeLetter.body" rows={12} hint="Supports line breaks for formatting" />
          </div>
        )}

        {activeTab === 'contact' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Contact Information</h3>
            <Field label="Email Address" path="contact.email" type="email" />
            <Field label="Phone" path="contact.phone" />
            <Field label="Address" path="contact.address" />
          </div>
        )}

        {activeTab === 'social' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Social Media Links</h3>
            <Field label="Instagram" path="social.instagram" />
            <Field label="Twitter / X" path="social.twitter" />
            <Field label="Facebook" path="social.facebook" />
            <Field label="YouTube" path="social.youtube" />
            <Field label="TikTok" path="social.tiktok" />
          </div>
        )}

        {activeTab === 'guidelines' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Community Guidelines</h3>
            <Field
              label="Guidelines Content"
              path="communityGuidelines"
              rows={20}
              hint="Supports Markdown formatting"
            />
          </div>
        )}

        {activeTab === 'privacy' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Privacy Policy</h3>
            <Field
              label="Privacy Policy Content"
              path="privacyPolicy"
              rows={20}
              hint="Supports Markdown formatting"
            />
          </div>
        )}

        {activeTab === 'membership' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Membership Invitation Email</h3>
            <Field
              label="Invitation Message"
              path="membershipInvitationMessage"
              rows={8}
              hint="Included in the approval email sent to accepted members"
            />
          </div>
        )}

        {activeTab === 'seo' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-4">SEO Settings</h3>
            <Field label="Site Title" path="seo.siteTitle" />
            <Field label="Meta Description" path="seo.metaDescription" rows={3} />
            <Field label="OG Image URL" path="seo.ogImage" hint="Recommended: 1200x630px" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
