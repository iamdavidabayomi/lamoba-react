import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return <header className="bg-white shadow-sm sticky top-0 z-50">
    <div className="container mx-auto px-4 md:px-6 lg:px-8 flex justify-between items-center py-3 md:py-4">
      <Link to="/" className="flex items-center">
        <img src="/logo.png" alt="Lamoba Verhuisbedrijf Logo" className="h-12 md:h-14 lg:h-16" />
      </Link>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
        {/* <Link to="/" className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/') ? 'text-primary' : 'text-black'}`}>
          Home
        </Link> */}
        <Link to="/about" className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/about') ? 'text-primary' : 'text-black'}`}>
          Over Ons
        </Link>
        <Link to="/services" className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/services') ? 'text-primary' : 'text-black'}`}>
          Diensten
        </Link>
        <Link to="/rates" className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/rates') ? 'text-primary' : 'text-black'}`}>
          Tarieven
        </Link>
        <Link to="/moving-tips" className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/moving-tips') ? 'text-primary' : 'text-black'}`}>
          Verhuistips
        </Link>
        <Link to="/blog" className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/blog') ? 'text-primary' : 'text-black'}`}>
          Blog
        </Link>
        <Link to="/contact" className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/contact') ? 'text-primary' : 'text-black'}`}>
          Contact
        </Link>
      </nav>
      {/* Desktop CTA Buttons */}
      <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
        <a href="tel:+31657088522" className="flex items-center text-primary font-medium text-sm xl:text-base">
          <Phone size={16} className="mr-2" />
          Bel Ons
        </a>
        <Link to="/quote" className="bg-[#64963C] hover:bg-[#588534] text-white font-medium py-2 px-4 xl:py-3 xl:px-6 rounded-lg transition-all duration-300 shadow-sm text-sm xl:text-base">
          Offerte Aanvragen
        </Link>
      </div>
      <div className="flex gap-4 lg:hidden">
        {/* Tablet CTA Buttons (visible on md, hidden on mobile and desktop) */}
        <div className="hidden self-end justify-self-end md:flex lg:hidden items-center space-x-2">
          <a href="tel:+31657088522" className="flex items-center text-primary font-medium text-sm">
            <Phone size={16} className="mr-2" />
            Bel Ons
          </a>
          <Link to="/quote" className="bg-[#64963C] hover:bg-[#588534] text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 shadow-sm text-sm">
            Offerte Aanvragen
          </Link>
        </div>
        {/* Mobile Menu Button */}
        <button className="lg:hidden text-black ml-2" onClick={toggleMenu} aria-label="Toggle menu">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </div>
    {/* Mobile Navigation */}
    {isMenuOpen && <div className="lg:hidden bg-white shadow-lg absolute top-full left-0 w-full z-50">
      <div className="container mx-auto px-4 md:px-6 py-4 flex flex-col space-y-4">
        {/* <Link to="/" className="py-2 font-medium" onClick={toggleMenu}>
          Home
        </Link> */}
        <Link to="/about" className="py-2 font-medium" onClick={toggleMenu}>
          Over Ons
        </Link>
        <Link to="/services" className="py-2 font-medium" onClick={toggleMenu}>
          Diensten
        </Link>
        <Link to="/rates" className="py-2 font-medium" onClick={toggleMenu}>
          Tarieven
        </Link>
        <Link to="/moving-tips" className="py-2 font-medium" onClick={toggleMenu}>
          Verhuistips
        </Link>
        <Link to="/blog" className="py-2 font-medium" onClick={toggleMenu}>
          Blog
        </Link>
        <Link to="/contact" className="py-2 font-medium" onClick={toggleMenu}>
          Contact
        </Link>
        {/* Mobile-only CTA buttons in dropdown */}
        <div className="pt-2 flex flex-col space-y-3 md:hidden">
          <a href="tel:+31657088522" className="flex items-center text-primary font-medium">
            <Phone size={18} className="mr-2" />
            Bel Ons
          </a>
          <Link to="/quote" className="btn-primary text-center" onClick={toggleMenu}>
            Offerte Aanvragen
          </Link>
        </div>
      </div>
    </div>}
  </header>;
};