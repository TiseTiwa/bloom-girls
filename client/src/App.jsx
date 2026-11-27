import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layout
import PageLayout from './components/layout/PageLayout';

// Public Pages
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Community from './pages/Community/Community';
import WelcomeLetter from './pages/WelcomeLetter/WelcomeLetter';
import Activities from './pages/Activities/Activities';
import Journal from './pages/Journal/Journal';
import Article from './pages/Article/Article';
import Membership from './pages/Membership/Membership';
import Contact from './pages/Contact/Contact';
import Privacy from './pages/Privacy/Privacy';
import Guidelines from './pages/Guidelines/Guidelines';

// Admin Pages
import Login from './pages/Admin/Login';
import AdminLayout from './pages/Admin/AdminLayout';
import Dashboard from './pages/Admin/Dashboard/Dashboard';
import AdminApplications from './pages/Admin/Applications/Applications';
import ApplicationDetail from './pages/Admin/Applications/ApplicationDetail';
import AdminArticles from './pages/Admin/Articles/Articles';
import ArticleEditor from './pages/Admin/Articles/ArticleEditor';
import AdminActivities from './pages/Admin/Activities/Activities';
import ActivityForm from './pages/Admin/Activities/ActivityForm';
import ContactSubmissions from './pages/Admin/ContactSubmissions/ContactSubmissions';
import Settings from './pages/Admin/Settings/Settings';

const ProtectedRoute = ({ children }) => {
  const { admin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bloom-ivory">
        <div className="w-10 h-10 border-4 border-bloom-lavender border-t-bloom-plum rounded-full animate-spin" />
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

const App = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PageLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/community" element={<Community />} />
        <Route path="/welcome-letter" element={<WelcomeLetter />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/journal/:slug" element={<Article />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/guidelines" element={<Guidelines />} />
      </Route>

      {/* Admin Login */}
      <Route path="/admin/login" element={<Login />} />

      {/* Protected Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="applications" element={<AdminApplications />} />
        <Route path="applications/:id" element={<ApplicationDetail />} />
        <Route path="articles" element={<AdminArticles />} />
        <Route path="articles/new" element={<ArticleEditor />} />
        <Route path="articles/:id" element={<ArticleEditor />} />
        <Route path="activities" element={<AdminActivities />} />
        <Route path="activities/new" element={<ActivityForm />} />
        <Route path="activities/:id" element={<ActivityForm />} />
        <Route path="contacts" element={<ContactSubmissions />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
