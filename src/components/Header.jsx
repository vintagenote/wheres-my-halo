import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PenLine } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-pure-white/95 backdrop-blur-md border-b border-black/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 border-2 border-pure-black rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
              <span className="font-serif text-lg font-bold">H</span>
            </div>
            <span className="font-serif text-2xl font-semibold tracking-tight hidden sm:block">
              Where's My Halo?
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-medium-gray ${
                location.pathname === '/' ? 'text-pure-black' : 'text-medium-gray'
              }`}
            >
              Stories
            </Link>
            <Link
              to="/admin"
              className={`flex items-center gap-2 text-sm font-medium tracking-wide uppercase transition-colors hover:text-medium-gray ${
                location.pathname === '/admin' ? 'text-pure-black' : 'text-medium-gray'
              }`}
            >
              <PenLine size={16} />
              Write
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-black/5 rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-pure-white border-b border-black/5 transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col py-6 px-6 gap-4">
          <Link
            to="/"
            className="text-lg font-serif font-medium py-2 border-b border-black/5"
          >
            Stories
          </Link>
          <Link
            to="/admin"
            className="text-lg font-serif font-medium py-2 flex items-center gap-2"
          >
            <PenLine size={18} />
            Write
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
