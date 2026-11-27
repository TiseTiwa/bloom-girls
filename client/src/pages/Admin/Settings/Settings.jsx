import { useState, useEffect, useRef } from 'react';
import api from '../../../services/api';
import { HiOutlineSave, HiOutlineRefresh, HiOutlinePhotograph, HiOutlineX } from 'react-icons/hi';

const tabs = [
  { id: 'hero', label: 'Hero' },
  { id: 'images', label: 'Images' },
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
      .then((res) => setSettings(res.data.settings || res.data))
      .catch(() => alert('Failed to load settings'))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      const res = await api.put('/admin/settings', settings);
      setSettings(res.data.settings || res.data);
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

  const getVal = (path) => {
    const keys = path.split('.');
    let val = settings;
    for (const k of keys) val = val?.[k];
    return val || '';
  };

  const Field = ({ label, path, type = 'text', rows, hint }) => {
    const val = getVal(path);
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

  const ImageUpload = ({ label, path, hint, recommended }) => {
    const val = getVal(path);
    const fileRef = useRef(null);
    const [uploading, setUploading] = useState(false);
    const [dragOver, setDragOver] = useState(false);

    const apiBase = import.meta.env.VITE_API_URL
      ? import.meta.env.VITE_API_URL.replace('/api', '')
      : '';

    const handleUpload = async (file) => {
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) {
        alert('File must be under 5MB');
        return;
      }
      setUploading(true);
      try {
        const formData = new FormData();
        formData.append('image', file);
        const res = await api.post('/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        update(path, res.data.url);
      } catch (err) {
        alert('Upload failed — ' + (err.response?.data?.error || 'try again'));
      } finally {
        setUploading(false);
      }
    };

    const handleDrop = (e) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) handleUpload(file);
    };

    return (
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>

        {val ? (
          <div className="relative inline-block">
            <img
              src={val.startsWith('http') ? val : `${apiBase}${val}`}
              alt={label}
              className="w-full max-w-sm h-40 object-cover rounded-lg border border-gray-200"
            />
            <button
              onClick={() => update(path, '')}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 shadow-sm"
              title="Remove image"
            >
              <HiOutlineX className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={`w-full max-w-sm h-40 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition-colors ${
              dragOver
                ? 'border-bloom-dusty-rose bg-bloom-dusty-rose/5'
                : 'border-gray-200 hover:border-bloom-dusty-rose/50 hover:bg-gray-50'
            }`}
          >
            {uploading ? (
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 h-6 border-2 border-bloom-dusty-rose/30 border-t-bloom-dusty-rose rounded-full animate-spin" />
                <span className="text-xs text-gray-500">Uploading...</span>
              </div>
            ) : (
              <>
                <HiOutlinePhotograph className="w-8 h-8 text-gray-300 mb-2" />
                <span className="text-xs text-gray-500">Click or drag image here</span>
                {recommended && (
                  <span className="text-xs text-gray-400 mt-1">{recommended}</span>
                )}
              </>
            )}
          </div>
        )}

        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp,image/svg+xml"
          className="hidden"
          onChange={(e) => handleUpload(e.target.files[0])}
        />

        {/* Manual URL fallback */}
        <div className="mt-2">
          <input
            type="text"
            value={val}
            onChange={(e) => update(path, e.target.value)}
            placeholder="Or paste an image URL..."
            className="w-full max-w-sm px-3 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-bloom-dusty-rose/30 focus:border-bloom-dusty-rose"
          />
        </div>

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
            <Field label="Headline" path="hero.headline" />
            <Field label="Subtext" path="hero.subtext" rows={3} />
            <Field label="Primary CTA Text" path="hero.ctaPrimary" />
            <Field label="Secondary CTA Text" path="hero.ctaSecondary" />
            <ImageUpload
              label="Hero Background Image"
              path="hero.backgroundImage"
              hint="Leave empty for the default gradient background"
              recommended="Recommended: 1920×1080px"
            />
          </div>
        )}

        {activeTab === 'images' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Site Images</h3>
            <p className="text-sm text-gray-500 mb-6">
              Upload images used across the website. Click to upload or drag and drop. Max 5MB per image.
            </p>
            <ImageUpload
              label="Site Logo"
              path="images.logo"
              recommended="Recommended: 200×60px, PNG with transparency"
            />
            <ImageUpload
              label="About Page Hero Image"
              path="images.aboutHero"
              recommended="Recommended: 1200×600px"
            />
            <ImageUpload
              label="Community Page Hero Image"
              path="images.communityHero"
              recommended="Recommended: 1200×600px"
            />
            <ImageUpload
              label="OG / Social Share Image"
              path="images.ogImage"
              hint="Shown when the site is shared on social media"
              recommended="Recommended: 1200×630px"
            />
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
              path="membership.invitationMessage"
              rows={8}
              hint="Included in the approval email sent to accepted members"
            />
          </div>
        )}

        {activeTab === 'seo' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-4">SEO Settings</h3>
            <Field label="Site Title" path="seo.siteTitle" />
            <Field label="Meta Description" path="seo.siteDescription" rows={3} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
