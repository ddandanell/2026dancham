import { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, Search, X, ArrowRight } from 'lucide-react';

interface NavItem {
  name: string;
  path?: string;
  children?: { name: string; path: string; description?: string; icon?: string }[];
}

const navItems: NavItem[] = [
  { name: 'Home', path: '/' },
  {
    name: 'About',
    children: [
      { name: 'About Us', path: '/about', description: 'Our story, mission & vision' },
      { name: 'Board of Directors', path: '/about#board', description: 'Meet our leadership team' },
      { name: 'Timeline', path: '/about#timeline', description: 'Our journey since 1984' },
    ],
  },
  {
    name: 'Community',
    children: [
      { name: 'Member Directory', path: '/members', description: 'Browse 150+ member companies' },
      { name: 'Events', path: '/events', description: 'Networking forums & galas' },
      { name: 'Gallery', path: '/gallery', description: 'Photos from our events' },
    ],
  },
  {
    name: 'Resources',
    children: [
      { name: 'News & Insights', path: '/news', description: 'Latest updates & articles' },
      { name: 'Support for Members', path: '/support', description: 'How we help your business' },
      { name: 'Regional Network', path: '/regional-network', description: 'Our partners & chambers' },
    ],
  },
  { name: 'Membership', path: '/membership' },
  { name: 'Contact', path: '/contact' },
];

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div className="relative w-6 h-5 flex flex-col justify-between">
      <motion.span
        animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="block h-0.5 w-full rounded-full bg-current origin-left"
      />
      <motion.span
        animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="block h-0.5 w-full rounded-full bg-current"
      />
      <motion.span
        animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="block h-0.5 w-full rounded-full bg-current origin-left"
      />
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
    setSearchOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleDropdownEnter = useCallback((name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(name);
  }, []);

  const handleDropdownLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  }, []);

  const isHome = location.pathname === '/';

  const navBgClass = scrolled
    ? 'bg-white/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(15,31,60,0.08)]'
    : isHome
    ? 'bg-transparent'
    : 'bg-white/90 backdrop-blur-xl';

  const textColor = scrolled || !isHome ? 'text-danish-navy' : 'text-white';
  const isLight = scrolled || !isHome;

  const searchResults = searchQuery.length > 1
    ? navItems.flatMap(item =>
        item.children
          ? item.children.filter(child =>
              child.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              child.description?.toLowerCase().includes(searchQuery.toLowerCase())
            ).map(child => ({ ...child, parent: item.name }))
          : item.name.toLowerCase().includes(searchQuery.toLowerCase())
            ? [{ name: item.name, path: item.path || '', parent: 'Page' }]
            : []
      )
    : [];

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-warm-gold z-[60] origin-left"
        style={{ scaleX }}
      />

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBgClass}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-16 sm:h-20 lg:h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center shrink-0 z-50">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
                src="/images/dancham-logo.png"
                alt="DanCham Indonesia"
                className={`h-10 sm:h-12 w-auto transition-all duration-500 ${
                  menuOpen || scrolled || !isHome ? 'brightness-100' : 'brightness-0 invert'
                }`}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
              {navItems.map((item) => {
                const hasDropdown = !!item.children;
                const isActive = item.path === location.pathname ||
                  (hasDropdown && item.children?.some(c => c.path === location.pathname));
                
                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => hasDropdown && handleDropdownEnter(item.name)}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <Link
                      to={item.path || '#'}
                      className={`relative px-4 py-2.5 text-sm font-medium rounded-full transition-all duration-300 flex items-center gap-1 ${
                        isActive
                          ? isLight ? 'text-danish-navy' : 'text-white'
                          : isLight ? 'text-gray-600 hover:text-danish-navy' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      <span className="relative z-10">{item.name}</span>
                      {hasDropdown && (
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                      )}
                      {isActive && (
                        <motion.div
                          layoutId="nav-pill"
                          className={`absolute inset-0 rounded-full ${isLight ? 'bg-danish-navy/[0.06]' : 'bg-white/10'}`}
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </Link>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {hasDropdown && activeDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.96 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
                        >
                          <div className="bg-white rounded-2xl shadow-xl shadow-danish-navy/10 border border-gray-100 p-2 min-w-[280px] overflow-hidden">
                            {item.children?.map((child, i) => (
                              <motion.div
                                key={child.path}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                              >
                                <Link
                                  to={child.path}
                                  className="flex items-start gap-3 px-4 py-3 rounded-xl hover:bg-danish-navy/[0.03] transition-colors group"
                                >
                                  <div className="flex-1 min-w-0">
                                    <div className="text-sm font-semibold text-danish-navy group-hover:text-warm-gold transition-colors">
                                      {child.name}
                                    </div>
                                    {child.description && (
                                      <div className="text-xs text-gray-400 mt-0.5">{child.description}</div>
                                    )}
                                  </div>
                                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-warm-gold group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isLight ? 'hover:bg-danish-navy/5 text-gray-600' : 'hover:bg-white/10 text-white/70'
                }`}
              >
                {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
              </button>

              <Link
                to="/join"
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-500 ${
                  isLight
                    ? 'bg-danish-navy text-white hover:bg-danish-navy/90 hover:shadow-lg hover:shadow-danish-navy/15'
                    : 'bg-white/10 backdrop-blur-sm text-white border border-white/25 hover:bg-white/20'
                }`}
              >
                Become a Member
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden relative z-50 p-3 -mr-2 rounded-full tap-highlight-transparent ${textColor}`}
            >
              <HamburgerIcon open={menuOpen} />
            </button>
          </nav>
        </div>

        {/* Search Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-gray-100 bg-white/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
                <div className="relative max-w-2xl mx-auto">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search pages, events, members..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-warm-gold focus:ring-2 focus:ring-warm-gold/20 outline-none text-base transition-all bg-gray-50/50"
                  />
                </div>
                {searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-2xl mx-auto mt-4 space-y-1"
                  >
                    {searchResults.map((result) => (
                      <Link
                        key={result.path}
                        to={result.path}
                        onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                        className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-danish-navy/[0.03] transition-colors"
                      >
                        <div>
                          <div className="text-sm font-medium text-danish-navy">{result.name}</div>
                          {result.parent && <div className="text-xs text-gray-400">{result.parent}</div>}
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-300" />
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Menu - Full Screen Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-danish-navy/40 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 35 }}
              className="absolute top-0 right-0 bottom-0 w-[85vw] max-w-[400px] bg-white shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-6 h-16 sm:h-20 shrink-0">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400">Menu</span>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4">
                <nav className="space-y-1">
                  {navItems.map((item, i) => {
                    const isActive = item.path === location.pathname ||
                      (item.children?.some(c => c.path.split('#')[0] === location.pathname));
                    
                    return (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      >
                        {item.path ? (
                          <Link
                            to={item.path}
                            onClick={() => setMenuOpen(false)}
                            className={`group flex items-center justify-between px-4 py-4 rounded-2xl transition-all duration-300 ${
                              isActive ? 'bg-danish-navy text-white' : 'text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <span className={`text-lg font-medium ${isActive ? 'font-semibold' : ''}`}>
                              {item.name}
                            </span>
                            {isActive && <div className="w-2 h-2 rounded-full bg-warm-gold" />}
                          </Link>
                        ) : (
                          <div className="px-4 py-3">
                            <div className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">{item.name}</div>
                            <div className="space-y-1 ml-2">
                              {item.children?.map(child => (
                                <Link
                                  key={child.path}
                                  to={child.path}
                                  onClick={() => setMenuOpen(false)}
                                  className="block px-3 py-2 rounded-xl text-sm text-gray-600 hover:bg-gray-50 hover:text-danish-navy transition-colors"
                                >
                                  {child.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="mt-8"
                >
                  <Link
                    to="/join"
                    onClick={() => setMenuOpen(false)}
                    className="block w-full text-center px-6 py-4 rounded-2xl bg-danish-navy text-white font-semibold text-base hover:bg-danish-navy/90 transition-colors shadow-lg shadow-danish-navy/20"
                  >
                    Become a Member
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                  className="mt-10 pt-8 border-t border-gray-100"
                >
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">Get in touch</p>
                  <a href="mailto:admin@dancham.id" className="text-sm text-danish-navy hover:text-danish-red transition-colors">
                    admin@dancham.id
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
