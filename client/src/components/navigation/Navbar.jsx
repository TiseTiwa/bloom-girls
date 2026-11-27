import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMenuAlt3, HiOutlineX } from 'react-icons/hi';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Our Community', path: '/community' },
  { name: 'Activities', path: '/activities' },
  { name: 'Journal', path: '/journal' },
  { name: 'Welcome Letter', path: '/welcome-letter' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-bloom-ivory/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="page-container flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-heading text-2xl text-bloom-plum font-medium tracking-wide">
            Bloom Girls
          </span>
          <span className="text-lg group-hover:scale-110 transition-transform">🌹</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-body tracking-wide transition-colors duration-300 ${
                location.pathname === link.path
                  ? 'text-bloom-mauve font-medium'
                  : 'text-bloom-brown hover:text-bloom-plum'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/membership" className="btn-primary text-sm py-2.5 px-6">
            Join Bloom Girls
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-bloom-plum p-2"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
        >
          {isMobileOpen ? <HiOutlineX size={24} /> : <HiOutlineMenuAlt3 size={24} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-bloom-ivory/98 backdrop-blur-lg border-t border-bloom-rose-border"
          >
            <div className="page-container py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base font-body py-2 transition-colors ${
                    location.pathname === link.path
                      ? 'text-bloom-mauve font-medium'
                      : 'text-bloom-brown'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/membership"
                className="btn-primary text-center mt-2"
              >
                Join Bloom Girls
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
