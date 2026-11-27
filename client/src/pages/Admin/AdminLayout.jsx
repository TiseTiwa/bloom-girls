import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  HiOutlineHome,
  HiOutlineUserGroup,
  HiOutlineDocumentText,
  HiOutlineCalendar,
  HiOutlineMail,
  HiOutlineCog,
  HiOutlineLogout,
} from 'react-icons/hi';

const sidebarLinks = [
  { name: 'Dashboard', path: '/admin', icon: HiOutlineHome, end: true },
  { name: 'Applications', path: '/admin/applications', icon: HiOutlineUserGroup },
  { name: 'Articles', path: '/admin/articles', icon: HiOutlineDocumentText },
  { name: 'Activities', path: '/admin/activities', icon: HiOutlineCalendar },
  { name: 'Messages', path: '/admin/contacts', icon: HiOutlineMail },
  { name: 'Settings', path: '/admin/settings', icon: HiOutlineCog },
];

const AdminLayout = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-bloom-plum text-bloom-cream hidden md:flex flex-col">
        <div className="p-6 border-b border-bloom-cream/10">
          <h1 className="font-heading text-xl text-bloom-cream">Bloom Girls 🌹</h1>
          <p className="text-xs text-bloom-cream/50 mt-1">Admin Dashboard</p>
        </div>

        <nav className="flex-1 py-4">
          {sidebarLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
                  isActive
                    ? 'bg-bloom-cream/10 text-bloom-dusty-rose border-r-2 border-bloom-dusty-rose'
                    : 'text-bloom-cream/70 hover:text-bloom-cream hover:bg-bloom-cream/5'
                }`
              }
            >
              <link.icon className="w-5 h-5" />
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-bloom-cream/10">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-bloom-dusty-rose flex items-center justify-center text-bloom-plum text-sm font-medium">
              {admin?.name?.charAt(0)}
            </div>
            <div className="text-sm">
              <p className="text-bloom-cream">{admin?.name}</p>
              <p className="text-xs text-bloom-cream/50">{admin?.role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-2 py-2 text-sm text-bloom-cream/60 hover:text-bloom-cream transition-colors w-full"
          >
            <HiOutlineLogout className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <header className="md:hidden bg-bloom-plum text-bloom-cream p-4 flex items-center justify-between">
          <h1 className="font-heading text-lg">Bloom Girls 🌹</h1>
          <button onClick={handleLogout} className="text-sm text-bloom-cream/70">
            Sign Out
          </button>
        </header>

        {/* Mobile Nav */}
        <nav className="md:hidden bg-white border-b overflow-x-auto">
          <div className="flex">
            {sidebarLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-4 py-3 text-xs whitespace-nowrap border-b-2 transition-colors ${
                    isActive
                      ? 'border-bloom-mauve text-bloom-plum'
                      : 'border-transparent text-gray-500'
                  }`
                }
              >
                <link.icon className="w-4 h-4" />
                {link.name}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
