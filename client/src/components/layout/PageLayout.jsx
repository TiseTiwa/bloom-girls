import { Helmet } from 'react-helmet-async';
import { Outlet } from 'react-router-dom';
import Navbar from '../navigation/Navbar';
import Footer from '../footer/Footer';

const PageLayout = ({ children, title, description }) => {
  return (
    <>
      <Helmet>
        <title>{title ? `${title} | Bloom Girls` : 'Bloom Girls | You Can Breathe Here'}</title>
        {description && <meta name="description" content={description} />}
      </Helmet>
      <Navbar />
      <main className="min-h-screen">{children || <Outlet />}</main>
      <Footer />
    </>
  );
};

export default PageLayout;
