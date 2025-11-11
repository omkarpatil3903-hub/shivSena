import React from 'react';
import { FiFacebook, FiTwitter, FiYoutube, FiMenu, FiX } from 'react-icons/fi';
import ThakareImg from '../assets/images/thakare.jpg';
import NarakeFlag from '../assets/images/narake-flag.gif';
import LogoGif from '../assets/images/logo.gif';

const links = [
  { href: '#home', label: 'मुख्य पृष्ठ' },
  { href: '#about', label: 'परिचय' },
  { href: '#meetings', label: 'थोरांच्या भेटी' },
  { href: '#development', label: 'विकास कामे' },
  { href: '#movements', label: 'आंदोलने' },
  { href: '#social', label: 'सामाजिक' },
  { href: '#education', label: 'शैक्षणिक' },
  { href: '#women', label: 'महिला' },
  { href: '#youth', label: 'युवक क्रिडा' },
  { href: '#cooperation', label: 'सहकार' },
  { href: '#videos', label: 'व्हिडिओ गॅलरी' },
  { href: '#future', label: 'भविष्य योजना' },
  { href: '#contact', label: 'संपर्क' },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('home');
  const menuButtonRef = React.useRef(null);
  const firstFocusableRef = React.useRef(null);
  const lastFocusableRef = React.useRef(null);
  
  // Scrollspy effect
  React.useEffect(() => {
    const handleScroll = () => {
      const sections = links.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Body scroll lock and ESC key handler
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      
      // ESC key handler
      const handleEsc = (e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          menuButtonRef.current?.focus();
        }
      };
      
      document.addEventListener('keydown', handleEsc);
      
      // Focus trap
      const handleTabKey = (e) => {
        if (e.key !== 'Tab') return;
        
        const focusableElements = document.querySelectorAll(
          '.mobile-menu a, .mobile-menu button'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      };
      
      document.addEventListener('keydown', handleTabKey);
      
      return () => {
        document.removeEventListener('keydown', handleEsc);
        document.removeEventListener('keydown', handleTabKey);
      };
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
      <header className="sticky top-0 z-50 backdrop-blur bg-gradient-to-r from-orange-600 to-orange-700 shadow-lg" role="banner">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 sm:gap-3" onClick={() => setOpen(false)}>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center font-bold text-orange-600 text-sm sm:text-base">CN</div>
            <span className="font-bold text-base sm:text-lg text-white hidden sm:block">चंद्रदीप नरके</span>
          </a>
          <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="मुख्य नेव्हिगेशन">
            {links.map(l => {
              const isActive = activeSection === l.href.substring(1);
              return (
                <a 
                  key={l.href} 
                  href={l.href} 
                  className={`px-2 py-2 text-xs xl:text-sm font-medium text-white hover:bg-white/20 rounded transition ${
                    isActive ? 'bg-white/30' : ''
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {l.label}
                </a>
              );
            })}
          </nav>
          {/* <div className="hidden md:flex items-center gap-3 text-white">
            <a href="#" aria-label="Facebook" className="hover:text-orange-200 transition"><FiFacebook size={20} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-orange-200 transition"><FiTwitter size={20} /></a>
            <a href="#" aria-label="YouTube" className="hover:text-orange-200 transition"><FiYoutube size={20} /></a>
          </div> */}
          <button 
            ref={menuButtonRef}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/20 transition"
            onClick={() => setOpen(v => !v)} 
            aria-label={open ? 'मेनू बंद करा' : 'मेनू उघडा'}
            aria-expanded={open}
            aria-controls="mobile-menu">
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </header>

      {/* Logo/Image Banner Section */}
      <div style={{ background: '#FFF8F0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-16 h-20 sm:h-24 md:h-32 flex items-center justify-between">
          <img src={LogoGif} alt="Logo" style={{ mixBlendMode: 'multiply', background: '#FFF8F0' }} className="h-16 sm:h-20 md:h-28 w-auto object-contain flex-shrink-0 ml-2 sm:ml-4" />
          <img src={ThakareImg} alt="Thakare" style={{ mixBlendMode: 'multiply', background: '#FFF8F0' }} className="h-16 sm:h-20 md:h-28 w-auto object-contain flex-shrink-0 mr-2 sm:mr-4" />
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden mobile-menu">
          <div className="fixed inset-0 bg-black/50" onClick={closeMenu} aria-hidden="true"></div>
          <nav 
            id="mobile-menu"
            className="fixed top-16 left-0 right-0 bottom-0 bg-gradient-to-b from-orange-600 to-orange-700 overflow-y-auto"
            role="navigation"
            aria-label="मोबाइल नेव्हिगेशन"
          >
            <div className="px-4 py-6 grid gap-2">
              {links.map((l, idx) => {
                const isActive = activeSection === l.href.substring(1);
                return (
                  <a 
                    key={l.href} 
                    href={l.href} 
                    ref={idx === 0 ? firstFocusableRef : (idx === links.length - 1 ? lastFocusableRef : null)}
                    className={`py-3 px-4 text-white font-medium text-lg hover:bg-white/20 rounded-lg transition active:bg-white/30 ${
                      isActive ? 'bg-white/30' : ''
                    }`}
                    onClick={closeMenu}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {l.label}
                  </a>
                );
              })}
              <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-white/20">
                <a href="#" aria-label="Facebook वर फॉलो करा" className="text-white hover:text-orange-200 transition focus:outline-none focus:ring-2 focus:ring-white rounded">
                  <FiFacebook size={28} />
                </a>
                <a href="#" aria-label="Twitter वर फॉलो करा" className="text-white hover:text-orange-200 transition focus:outline-none focus:ring-2 focus:ring-white rounded">
                  <FiTwitter size={28} />
                </a>
                <a href="#" aria-label="YouTube वर फॉलो करा" className="text-white hover:text-orange-200 transition focus:outline-none focus:ring-2 focus:ring-white rounded">
                  <FiYoutube size={28} />
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
