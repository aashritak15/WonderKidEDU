
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Heart, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavLinkClick = (id: string) => {
    setIsMenuOpen(false);
    
    if (location.pathname === "/") {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-cream/90 backdrop-blur-md shadow-[0_2px_16px_rgba(63,61,86,0.06)] py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="wk-container flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <img 
            src="/uploads/c10e6a63-3cef-4842-b5be-0ca4e0fcab05.png" 
            alt="Wonder Kid EDU" 
            className="h-12 w-auto" 
          />
          <span className="font-semibold tracking-headline text-ink">Wonder Kid EDU</span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => handleNavLinkClick("home")} 
            className="nav-link"
          >
            Home
          </button>
          <button 
            onClick={() => handleNavLinkClick("about")} 
            className="nav-link"
          >
            About
          </button>
          <Link to="/learn" className="nav-link">
            Learn
          </Link>
          <a href="https://hcb.hackclub.com/donations/start/wonder-kid-edu" 
             target="_blank" 
             rel="noopener noreferrer" 
             className="btn-subtle text-sm">
            <Heart size={14} aria-hidden="true" /> Donate
          </a>
          <Link to="/learn" className="btn-primary">
            Start Learning
          </Link>
        </div>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden rounded-full p-2 text-ink hover:text-sky-ink"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-cream shadow-md py-4 px-6 animate-fadeIn">
          <div className="flex flex-col space-y-4">
            <button 
              onClick={() => handleNavLinkClick("home")} 
              className="nav-link"
            >
              Home
            </button>
            <button 
              onClick={() => handleNavLinkClick("about")} 
              className="nav-link"
            >
              About
            </button>
            <Link to="/learn" className="nav-link">
              Learn
            </Link>
            <Link to="/learn" className="btn-primary w-full text-center">
              Start Learning
            </Link>
            <a href="https://hcb.hackclub.com/donations/start/wonder-kid-edu" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="btn-subtle justify-center">
              <Heart size={14} aria-hidden="true" /> Donate
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
