import { Link } from 'react-router-dom';
import { FaInstagram, FaTwitter, FaFacebookF, FaTiktok, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'About', path: '/about' },
    { name: 'Journal', path: '/journal' },
    { name: 'Activities', path: '/activities' },
    { name: 'Welcome Letter', path: '/welcome-letter' },
    { name: 'Become a Member', path: '/membership' },
    { name: 'Contact', path: '/contact' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Community Guidelines', path: '/guidelines' },
  ];

  return (
    <footer className="bg-bloom-plum text-bloom-cream">
      {/* Main Footer */}
      <div className="page-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-3xl text-bloom-cream font-light mb-2">
              Bloom Girls 🌹
            </h3>
            <p className="font-heading text-lg text-bloom-dusty-rose italic mb-4">
              You can breathe here.
            </p>
            <p className="text-bloom-cream/70 text-sm leading-relaxed max-w-md">
              Growing spiritually, emotionally, socially and intellectually — together.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-bloom-dusty-rose font-body font-medium mb-6">
              Explore
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-bloom-cream/70 hover:text-bloom-dusty-rose transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-bloom-dusty-rose font-body font-medium mb-6">
              Information
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-bloom-cream/70 hover:text-bloom-dusty-rose transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social (placeholder — links configured via admin) */}
            <div className="flex gap-4 mt-8">
              <span className="w-9 h-9 rounded-full bg-bloom-cream/10 flex items-center justify-center text-bloom-cream/50 hover:bg-bloom-dusty-rose hover:text-white transition-all cursor-pointer">
                <FaInstagram size={16} />
              </span>
              <span className="w-9 h-9 rounded-full bg-bloom-cream/10 flex items-center justify-center text-bloom-cream/50 hover:bg-bloom-dusty-rose hover:text-white transition-all cursor-pointer">
                <FaTwitter size={16} />
              </span>
              <span className="w-9 h-9 rounded-full bg-bloom-cream/10 flex items-center justify-center text-bloom-cream/50 hover:bg-bloom-dusty-rose hover:text-white transition-all cursor-pointer">
                <FaTiktok size={16} />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-bloom-cream/10">
        <div className="page-container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-bloom-cream/40">
            &copy; {currentYear} Bloom Girls. All rights reserved.
          </p>
          <p className="font-heading text-sm text-bloom-cream/50 italic text-center">
            May you always find room to grow, rest and begin again.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
