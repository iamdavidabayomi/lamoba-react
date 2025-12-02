```App.tsx
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ServicesPage } from './pages/ServicesPage'
import { RatesPage } from './pages/RatesPage'
import { QuotePage } from './pages/QuotePage'
import { MovingTipsPage } from './pages/MovingTipsPage'
import { BlogPage } from './pages/BlogPage'
import { BlogPostPage } from './pages/BlogPostPage'
import { ContactPage } from './pages/ContactPage'
import { TermsPage } from './pages/TermsPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
export function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/rates" element={<RatesPage />} />
        <Route path="/quote" element={<QuotePage />} />
        <Route path="/moving-tips" element={<MovingTipsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogPostPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

```

```components/CTASection.tsx
import React from 'react';
import { Link } from 'react-router-dom';
interface CTASectionProps {
  title: string;
  description: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  bgColor?: string;
}
export const CTASection = ({
  title,
  description,
  primaryButtonText,
  primaryButtonLink,
  secondaryButtonText,
  secondaryButtonLink,
  bgColor = 'bg-[#F5F9F2]'
}: CTASectionProps) => {
  return <section className={`${bgColor} py-20`}>
      <div className="container mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to={primaryButtonLink} className="btn-primary">
            {primaryButtonText}
          </Link>
          {secondaryButtonText && secondaryButtonLink && <Link to={secondaryButtonLink} className="btn-secondary">
              {secondaryButtonText}
            </Link>}
        </div>
      </div>
    </section>;
};
```

```components/Footer.tsx
import React from 'react'
import { Link } from 'react-router-dom'
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
} from 'lucide-react'
export const Footer = () => {
  return (
    <footer className="bg-[#F5F9F2] pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <img
              src="https://uploadthingy.s3.us-west-1.amazonaws.com/4L94TckhP9H6pWDeXGprWo/cropped.png"
              alt="Lamoba Verhuisbedrijf Logo"
              className="h-16 mb-4"
            />
            <p className="text-gray-700 mb-4">
              Premium moving services across the Netherlands — designed for
              comfort, safety, and peace of mind.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-primary hover:text-secondary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-primary hover:text-secondary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-primary hover:text-secondary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/rates"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  Rates
                </Link>
              </li>
              <li>
                <Link
                  to="/quote"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  Get a Quote
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/services"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  Home Moving
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  Apartment & Student Moving
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  Office & Business Relocation
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  Man & Van Service
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  Packing & Unpacking
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  Storage Solutions
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Phone
                  size={20}
                  className="text-primary mr-2 mt-1 flex-shrink-0"
                />
                <a
                  href="tel:+31643573904"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  +31 6 4357 3904
                </a>
              </li>
              <li className="flex items-start">
                <Mail
                  size={20}
                  className="text-primary mr-2 mt-1 flex-shrink-0"
                />
                <a
                  href="mailto:info@lamobaverhuisbedrijf.nl"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  info@lamobaverhuisbedrijf.nl
                </a>
              </li>
              <li className="flex items-start">
                <MapPin
                  size={20}
                  className="text-primary mr-2 mt-1 flex-shrink-0"
                />
                <span className="text-gray-700">
                  Utrechtseweg 1A
                  <br />
                  Amersfoort, Netherlands
                </span>
              </li>
            </ul>
          </div>
        </div>
        <hr className="border-gray-200 my-8" />
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Lamoba Verhuisbedrijf. All rights
            reserved.
          </p>
          <div className="flex space-x-4 text-sm">
            <Link
              to="/terms"
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Terms & Conditions
            </Link>
            <Link
              to="/privacy"
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

```

```components/Header.tsx
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const isActive = (path: string) => location.pathname === path
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 flex justify-between items-center py-3 md:py-4">
        <Link to="/" className="flex items-center">
          <img
            src="https://uploadthingy.s3.us-west-1.amazonaws.com/4L94TckhP9H6pWDeXGprWo/cropped.png"
            alt="Lamoba Verhuisbedrijf Logo"
            className="h-12 md:h-14 lg:h-16"
          />
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          <Link
            to="/"
            className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/') ? 'text-primary' : 'text-black'}`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/about') ? 'text-primary' : 'text-black'}`}
          >
            About Us
          </Link>
          <Link
            to="/services"
            className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/services') ? 'text-primary' : 'text-black'}`}
          >
            Services
          </Link>
          <Link
            to="/rates"
            className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/rates') ? 'text-primary' : 'text-black'}`}
          >
            Rates
          </Link>
          <Link
            to="/moving-tips"
            className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/moving-tips') ? 'text-primary' : 'text-black'}`}
          >
            Moving Tips
          </Link>
          <Link
            to="/blog"
            className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/blog') ? 'text-primary' : 'text-black'}`}
          >
            Blog
          </Link>
          <Link
            to="/contact"
            className={`font-medium hover:text-primary transition-colors text-sm xl:text-base ${isActive('/contact') ? 'text-primary' : 'text-black'}`}
          >
            Contact
          </Link>
        </nav>
        {/* Desktop CTA Buttons */}
        <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
          <a
            href="tel:+31643573904"
            className="flex items-center text-primary font-medium text-sm xl:text-base"
          >
            <Phone size={16} className="mr-2" />
            Call Us
          </a>
          <Link
            to="/quote"
            className="bg-[#64963C] hover:bg-[#588534] text-white font-medium py-2 px-4 xl:py-3 xl:px-6 rounded-lg transition-all duration-300 shadow-sm text-sm xl:text-base"
          >
            Get a Quote
          </Link>
        </div>
        <div className="flex gap-4">
          {/* Tablet CTA Buttons (visible on md, hidden on mobile and desktop) */}
          <div className="hidden self-end justify-self-end md:flex lg:hidden items-center space-x-2">
            <a
              href="tel:+31643573904"
              className="flex items-center text-primary font-medium text-sm"
            >
              <Phone size={16} className="mr-2" />
              Call Us
            </a>
            <Link
              to="/quote"
              className="bg-[#64963C] hover:bg-[#588534] text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 shadow-sm text-sm"
            >
              Get a Quote
            </Link>
          </div>
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-black ml-2"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg absolute top-full left-0 w-full z-50">
          <div className="container mx-auto px-4 md:px-6 py-4 flex flex-col space-y-4">
            <Link to="/" className="py-2 font-medium" onClick={toggleMenu}>
              Home
            </Link>
            <Link to="/about" className="py-2 font-medium" onClick={toggleMenu}>
              About Us
            </Link>
            <Link
              to="/services"
              className="py-2 font-medium"
              onClick={toggleMenu}
            >
              Services
            </Link>
            <Link to="/rates" className="py-2 font-medium" onClick={toggleMenu}>
              Rates
            </Link>
            <Link
              to="/moving-tips"
              className="py-2 font-medium"
              onClick={toggleMenu}
            >
              Moving Tips
            </Link>
            <Link to="/blog" className="py-2 font-medium" onClick={toggleMenu}>
              Blog
            </Link>
            <Link
              to="/contact"
              className="py-2 font-medium"
              onClick={toggleMenu}
            >
              Contact
            </Link>
            {/* Mobile-only CTA buttons in dropdown */}
            <div className="pt-2 flex flex-col space-y-3 md:hidden">
              <a
                href="tel:+31643573904"
                className="flex items-center text-primary font-medium"
              >
                <Phone size={18} className="mr-2" />
                Call Us
              </a>
              <Link
                to="/quote"
                className="btn-primary text-center"
                onClick={toggleMenu}
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

```

```components/ServiceCard.tsx
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}
export const ServiceCard = ({
  title,
  description,
  icon
}: ServiceCardProps) => {
  return <div className="bg-white rounded-xl shadow-custom p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="bg-[#F5F9F2] p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4 text-primary">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <Link to="/services" className="flex items-center text-primary font-medium hover:underline">
        Learn more <ArrowRight size={16} className="ml-1" />
      </Link>
    </div>;
};
```

```components/TrustBadge.tsx
import React from 'react'
import { CheckCircle } from 'lucide-react'
interface TrustBadgeProps {
  text: string
}
export const TrustBadge = ({ text }: TrustBadgeProps) => {
  return (
    <div className="flex items-center bg-white rounded-lg shadow-sm px-3 md:px-4 py-2 md:py-3">
      <CheckCircle className="text-primary mr-2 flex-shrink-0" size={18} />
      <span className="font-medium text-gray-900 text-sm md:text-base">
        {text}
      </span>
    </div>
  )
}

```

```index.css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;
@layer base {
  body {
    font-family: 'Inter', sans-serif;
  }
}
@layer components {
  .section-title {
    @apply text-3xl md:text-4xl font-bold mb-4;
  }
  .section-subtitle {
    @apply text-lg md:text-xl text-gray-700 mb-6;
  }
  .shadow-custom {
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  }
  .btn-primary {
    @apply bg-[#64963C] hover:bg-[#588534] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 shadow-sm;
  }
  .btn-secondary {
    @apply bg-white text-primary border-2 border-primary hover:bg-gray-50 font-medium py-3 px-6 rounded-lg transition-all duration-300;
  }
  .prose {
    @apply text-gray-800;
  }
  .prose h2 {
    @apply text-primary;
  }
  .prose ul {
    @apply text-gray-700;
  }
  .prose p {
    @apply leading-relaxed;
  }
  .prose strong {
    @apply text-gray-900 font-semibold;
  }
}
```

```index.tsx
import React from 'react';
import './index.css';
import { render } from 'react-dom';
import { App } from './App';
render(<App />, document.getElementById('root'));
```

```pages/AboutPage.tsx
import React from 'react'
import { CheckCircle } from 'lucide-react'
import { CTASection } from '../components/CTASection'
import { MapSection } from '../components/MapSection'
export const AboutPage = () => {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Professional Movers You Can Trust.
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            At Lamoba Verhuisbedrijf, we believe moving should feel easy and
            comfortable — not overwhelming. Our team delivers premium relocation
            services designed around your needs, your schedule, and your peace
            of mind.
          </p>
        </div>
      </section>
      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-title">Our Mission</h2>
            <p className="text-xl">
              To provide safe, stress-free, and well-organized moving services
              throughout the Netherlands, executed with integrity, care, and
              professionalism.
            </p>
          </div>
        </div>
      </section>
      {/* Core Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="section-title text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-custom">
              <h3 className="font-bold text-xl mb-4">Care & Respect</h3>
              <p className="text-gray-700">
                Your belongings are handled as if they were our own.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-custom">
              <h3 className="font-bold text-xl mb-4">Transparency</h3>
              <p className="text-gray-700">
                Clear pricing, honest communication, and predictable timelines.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-custom">
              <h3 className="font-bold text-xl mb-4">Professionalism</h3>
              <p className="text-gray-700">
                Trained movers, proper equipment, and high-quality packing
                materials.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-custom">
              <h3 className="font-bold text-xl mb-4">Reliability</h3>
              <p className="text-gray-700">
                We show up on time, stay organized, and complete the job as
                promised.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* How We Work */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="section-title text-center mb-12">How We Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="flex">
              <div className="mr-4 bg-[#F5F9F2] h-12 w-12 rounded-full flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">We Plan</h3>
                <p className="text-gray-700">
                  We assess your move, understand your needs, and prepare a
                  clear plan.
                </p>
              </div>
            </div>
            <div className="flex">
              <div className="mr-4 bg-[#F5F9F2] h-12 w-12 rounded-full flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">We Pack</h3>
                <p className="text-gray-700">
                  Optional packing service using premium materials for maximum
                  protection.
                </p>
              </div>
            </div>
            <div className="flex">
              <div className="mr-4 bg-[#F5F9F2] h-12 w-12 rounded-full flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">We Move</h3>
                <p className="text-gray-700">
                  Safe lifting, careful loading, secure transport, and
                  damage-free delivery.
                </p>
              </div>
            </div>
            <div className="flex">
              <div className="mr-4 bg-[#F5F9F2] h-12 w-12 rounded-full flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">We Deliver</h3>
                <p className="text-gray-700">
                  We position items exactly where they belong — ready for you to
                  settle in.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Team Image Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Lamoba Moving Team"
              className="w-full h-64 md:h-80 lg:h-96 object-cover"
            />
          </div>
        </div>
      </section>
      {/* Map Section */}
      <MapSection />
      {/* CTA Section */}
      <CTASection
        title="Your comfort is our priority."
        description="Experience moving the Lamoba way."
        primaryButtonText="Get a Free Quote"
        primaryButtonLink="/quote"
      />
    </main>
  )
}

```

```pages/BlogPage.tsx
import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
export const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'How to Prepare for a Smooth Move in the Netherlands',
      excerpt:
        'Moving to a new home in the Netherlands requires careful planning and preparation. Here are our top tips to ensure a smooth transition.',
      image:
        'https://images.unsplash.com/photo-1600518464441-9306b5986a74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: 'June 15, 2023',
      author: 'Lamoba Team',
    },
    {
      id: 2,
      title: '5 Packing Mistakes to Avoid',
      excerpt:
        'Packing is one of the most critical aspects of moving. Learn about common mistakes and how to avoid them for a stress-free move.',
      image:
        'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: 'May 28, 2023',
      author: 'Lamoba Team',
    },
    {
      id: 3,
      title: 'Why Hiring Professionals Saves Time & Stress',
      excerpt:
        'DIY moving might seem cost-effective, but professional movers offer value beyond just transportation. Discover the benefits of hiring experts.',
      image:
        'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: 'April 10, 2023',
      author: 'Lamoba Team',
    },
    {
      id: 4,
      title: 'Small Apartment Moving: A Complete Checklist',
      excerpt:
        'Moving from or to a small apartment presents unique challenges. Follow our comprehensive checklist to make your small space move efficient.',
      image:
        'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: 'March 22, 2023',
      author: 'Lamoba Team',
    },
  ]
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Moving Tips & Insights
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Expert advice, practical tips, and industry insights to make your
            move easier.
          </p>
        </div>
      </section>
      {/* Blog Posts */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl shadow-custom overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-60 object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                  }}
                />
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <span>{post.author}</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-3">{post.title}</h2>
                  <p className="text-gray-700 mb-4">{post.excerpt}</p>
                  <Link
                    to={`/blog/${post.id}`}
                    className="flex items-center text-primary font-medium hover:underline"
                  >
                    Read more <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

```

```pages/BlogPostPage.tsx
import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, User } from 'lucide-react'
export const BlogPostPage = () => {
  const { id } = useParams()
  const blogPosts: {
    [key: string]: any
  } = {
    '1': {
      title: 'How to Prepare for a Smooth Move in the Netherlands',
      image:
        'https://images.unsplash.com/photo-1600518464441-9306b5986a74?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      date: 'June 15, 2023',
      author: 'Lamoba Team',
      content: `
        <p class="text-lg mb-6">Moving to a new home in the Netherlands can be an exciting yet challenging experience. Whether you're relocating within Amsterdam, moving from Utrecht to Rotterdam, or settling in a new city, proper preparation is key to ensuring a smooth transition. Here's our comprehensive guide to help you prepare for your move.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Start Planning Early</h2>
        <p class="mb-4">The earlier you start planning your move, the less stressful it will be. Ideally, begin preparations at least 8-12 weeks before your moving date. This gives you ample time to sort through belongings, arrange services, and handle administrative tasks.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Create a Moving Checklist</h2>
        <p class="mb-4">A detailed checklist is your best friend during a move. Include tasks such as:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Notifying your landlord or real estate agent</li>
          <li>Arranging utilities transfer or cancellation</li>
          <li>Updating your address with the municipality (gemeente)</li>
          <li>Informing banks, insurance companies, and employers</li>
          <li>Scheduling moving services</li>
          <li>Arranging parking permits for the moving truck</li>
        </ul>
        <h2 class="text-2xl font-bold mt-8 mb-4">Declutter and Organize</h2>
        <p class="mb-4">Moving is the perfect opportunity to declutter. Go through each room and decide what to keep, donate, sell, or discard. In the Netherlands, you can donate items to local thrift stores (kringloopwinkels) or sell them on platforms like Marktplaats.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Understand Dutch Moving Regulations</h2>
        <p class="mb-4">In the Netherlands, there are specific regulations to be aware of:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>You may need a parking permit for the moving truck in many cities</li>
          <li>Most apartment buildings have specific moving hours (usually weekdays)</li>
          <li>Elevators may need to be reserved in advance</li>
          <li>You're responsible for leaving your old home in good condition</li>
        </ul>
        <h2 class="text-2xl font-bold mt-8 mb-4">Pack Strategically</h2>
        <p class="mb-4">Start packing non-essential items early. Label boxes clearly with contents and destination rooms. Pack a separate box with essentials you'll need immediately in your new home, including:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Important documents and keys</li>
          <li>Basic toiletries and medications</li>
          <li>Change of clothes</li>
          <li>Phone chargers and basic electronics</li>
          <li>Basic kitchen items and snacks</li>
        </ul>
        <h2 class="text-2xl font-bold mt-8 mb-4">Hire Professional Movers</h2>
        <p class="mb-4">While DIY moving might seem cost-effective, professional movers like Lamoba can save you time, stress, and potential damage to your belongings. We handle everything from packing to transportation, ensuring your items arrive safely at your new home.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Final Tips</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Take photos of your old home before leaving</li>
          <li>Do a final walkthrough to ensure nothing is left behind</li>
          <li>Keep important documents with you, not in the moving truck</li>
          <li>Confirm all details with your moving company a few days before</li>
        </ul>
        <p class="mt-8 text-lg">Ready to make your move stress-free? Contact Lamoba today for a free quote and let our experienced team handle your relocation with care and professionalism.</p>
      `,
    },
    '2': {
      title: '5 Packing Mistakes to Avoid',
      image:
        'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      date: 'May 28, 2023',
      author: 'Lamoba Team',
      content: `
        <p class="text-lg mb-6">Packing is one of the most critical aspects of moving, yet it's where many people make costly mistakes. Whether you're moving across town or across the country, avoiding these common packing errors can save you time, money, and headaches.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">1. Starting Too Late</h2>
        <p class="mb-4">One of the biggest mistakes is underestimating how long packing takes. Many people wait until the last minute, leading to rushed, disorganized packing that increases the risk of damage and forgotten items.</p>
        <p class="mb-4"><strong>Solution:</strong> Start packing at least 3-4 weeks before your move. Begin with items you use least frequently, such as seasonal decorations, books, and off-season clothing. Create a packing schedule that breaks the task into manageable daily or weekly goals.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">2. Using Wrong or Low-Quality Boxes</h2>
        <p class="mb-4">Using old, damaged, or inappropriate boxes is a recipe for disaster. Weak boxes can break during transport, and using boxes that are too large can make them too heavy to lift safely.</p>
        <p class="mb-4"><strong>Solution:</strong> Invest in sturdy, appropriately-sized moving boxes. Use small boxes for heavy items like books, medium boxes for kitchen items, and large boxes for light, bulky items like bedding and pillows. Lamoba provides high-quality packing materials as part of our service.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">3. Not Labeling Boxes Properly</h2>
        <p class="mb-4">Unlabeled or poorly labeled boxes create chaos when unpacking. You'll waste time searching for essential items and may end up opening every box to find what you need.</p>
        <p class="mb-4"><strong>Solution:</strong> Label each box on multiple sides with:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Contents description</li>
          <li>Destination room</li>
          <li>Fragile warning if applicable</li>
          <li>Priority level (essential, can wait, etc.)</li>
        </ul>
        <p class="mb-4">Consider using a color-coding system where each room gets a specific color sticker or marker.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">4. Overpacking Boxes</h2>
        <p class="mb-4">Stuffing boxes to the brim might seem efficient, but it makes them too heavy to lift safely and increases the risk of the box breaking. Overpacked boxes also don't stack well, wasting space in the moving truck.</p>
        <p class="mb-4"><strong>Solution:</strong> Follow the "lift test" - if you can't comfortably lift the box, it's too heavy. Leave some space at the top of boxes for cushioning, and use packing paper or bubble wrap to fill gaps and prevent items from shifting.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">5. Not Protecting Fragile Items Properly</h2>
        <p class="mb-4">Simply wrapping fragile items in newspaper or placing them in a box isn't enough protection. Inadequate cushioning leads to broken dishes, damaged electronics, and shattered keepsakes.</p>
        <p class="mb-4"><strong>Solution:</strong> Use proper packing materials:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Bubble wrap for delicate items</li>
          <li>Packing paper for dishes and glassware</li>
          <li>Foam peanuts or crumpled paper for filling voids</li>
          <li>Original boxes for electronics when possible</li>
          <li>Dish pack boxes with cell dividers for glassware</li>
        </ul>
        <p class="mb-4">Wrap each item individually and create layers of cushioning at the bottom and top of boxes.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Bonus Tips for Successful Packing</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Keep an essentials box separate with items you'll need immediately</li>
          <li>Take photos of electronic setups before disconnecting</li>
          <li>Use towels and linens as extra padding for fragile items</li>
          <li>Keep important documents and valuables with you, not in the moving truck</li>
          <li>Don't pack hazardous materials - they're prohibited in moving trucks</li>
        </ul>
        <p class="mt-8 text-lg">Want to avoid packing stress altogether? Lamoba offers professional packing services using premium materials and expert techniques. Let us handle the packing while you focus on other aspects of your move. Contact us today for a quote!</p>
      `,
    },
    '3': {
      title: 'Why Hiring Professionals Saves Time & Stress',
      image:
        'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      date: 'April 10, 2023',
      author: 'Lamoba Team',
      content: `
        <p class="text-lg mb-6">When planning a move, many people consider handling it themselves to save money. While DIY moving might seem cost-effective at first glance, professional movers offer value that goes far beyond just transportation. Here's why hiring professionals like Lamoba is often the smarter choice.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Time is Money</h2>
        <p class="mb-4">A DIY move typically takes 2-3 times longer than a professional move. Consider the time spent:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Renting and picking up a truck</li>
          <li>Making multiple trips if your vehicle is too small</li>
          <li>Loading and unloading (often multiple times)</li>
          <li>Returning the rental truck</li>
          <li>Cleaning and potential damage repairs</li>
        </ul>
        <p class="mb-4">Professional movers complete the job in a fraction of the time, allowing you to focus on other important aspects of your move, such as setting up utilities, changing addresses, and settling into your new home.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Expertise and Experience</h2>
        <p class="mb-4">Professional movers have years of experience handling all types of items, from delicate antiques to bulky furniture. They know:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>How to properly pack and protect fragile items</li>
          <li>The best techniques for lifting and carrying heavy objects</li>
          <li>How to navigate tight spaces, stairs, and narrow doorways</li>
          <li>Efficient loading strategies to maximize truck space</li>
          <li>How to handle special items like pianos, artwork, and electronics</li>
        </ul>
        <p class="mb-4">This expertise significantly reduces the risk of damage to your belongings and property.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Proper Equipment and Materials</h2>
        <p class="mb-4">Professional moving companies invest in specialized equipment that makes moves safer and more efficient:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Dollies and hand trucks for heavy items</li>
          <li>Furniture pads and blankets for protection</li>
          <li>Straps and tie-downs for secure transport</li>
          <li>Professional-grade packing materials</li>
          <li>Tools for disassembly and reassembly</li>
        </ul>
        <p class="mb-4">Purchasing or renting all this equipment for a DIY move adds up quickly and you likely won't use it as effectively as professionals.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Insurance and Liability</h2>
        <p class="mb-4">When you move yourself, you're responsible for any damage to your belongings or property. Professional movers carry insurance that protects you against:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Damage to your items during transport</li>
          <li>Injuries that occur during the move</li>
          <li>Damage to doorways, walls, or floors</li>
          <li>Vehicle damage during transport</li>
        </ul>
        <p class="mb-4">This peace of mind alone is worth the investment for many people.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Physical Safety</h2>
        <p class="mb-4">Moving is physically demanding and injuries are common during DIY moves:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Back injuries from improper lifting</li>
          <li>Strained muscles from overexertion</li>
          <li>Cuts and bruises from sharp corners</li>
          <li>Falls from carrying items on stairs</li>
        </ul>
        <p class="mb-4">Professional movers are trained in proper lifting techniques and work as a team to handle heavy items safely. They're also covered by workers' compensation insurance if an injury does occur.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Stress Reduction</h2>
        <p class="mb-4">Moving is consistently ranked as one of life's most stressful events. Professional movers eliminate much of this stress by:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Handling the physical labor</li>
          <li>Providing a clear timeline and schedule</li>
          <li>Taking responsibility for the safe transport of your items</li>
          <li>Offering packing services if needed</li>
          <li>Managing logistics and coordination</li>
        </ul>
        <p class="mb-4">This allows you to focus on the emotional aspects of moving and settling into your new home.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Hidden Costs of DIY Moving</h2>
        <p class="mb-4">When calculating the cost of a DIY move, people often forget to include:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Truck rental and fuel costs</li>
          <li>Packing materials and supplies</li>
          <li>Equipment rental (dollies, blankets, etc.)</li>
          <li>Food and drinks for helpers</li>
          <li>Time off work (for you and helpers)</li>
          <li>Potential damage to belongings or property</li>
          <li>Medical costs if injuries occur</li>
        </ul>
        <p class="mb-4">When you add up all these costs, professional moving services often cost about the same or even less than a DIY move.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">The Lamoba Advantage</h2>
        <p class="mb-4">At Lamoba, we understand that every move is unique. We offer:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Transparent, upfront pricing with no hidden fees</li>
          <li>Trained, professional staff who treat your belongings with care</li>
          <li>Flexible scheduling to accommodate your timeline</li>
          <li>Comprehensive insurance coverage</li>
          <li>Modern, well-maintained equipment and vehicles</li>
          <li>Optional packing and unpacking services</li>
        </ul>
        <p class="mt-8 text-lg">Ready to experience a stress-free move? Contact Lamoba today for a free quote. Let us show you how professional moving services can save you time, stress, and potentially money while ensuring your belongings arrive safely at your new home.</p>
      `,
    },
    '4': {
      title: 'Small Apartment Moving: A Complete Checklist',
      image:
        'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      date: 'March 22, 2023',
      author: 'Lamoba Team',
      content: `
        <p class="text-lg mb-6">Moving from or to a small apartment presents unique challenges. Limited space, narrow staircases, and lack of elevators require special planning and consideration. Follow this comprehensive checklist to ensure your small apartment move goes smoothly.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">8 Weeks Before Moving</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Give notice to your landlord (check your lease for required notice period)</li>
          <li>Start researching and booking moving companies</li>
          <li>Create a moving budget and timeline</li>
          <li>Begin decluttering - small apartments mean less to move!</li>
          <li>Start collecting packing materials or arrange for packing services</li>
        </ul>
        <h2 class="text-2xl font-bold mt-8 mb-4">6 Weeks Before Moving</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Measure doorways, hallways, and staircases at both locations</li>
          <li>Measure large furniture to ensure it will fit</li>
          <li>Schedule elevator reservations if available</li>
          <li>Apply for parking permits for the moving truck</li>
          <li>Notify utility companies of your move date</li>
          <li>Update your address with important services and subscriptions</li>
        </ul>
        <h2 class="text-2xl font-bold mt-8 mb-4">4 Weeks Before Moving</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Start packing non-essential items</li>
          <li>Donate or sell items you no longer need</li>
          <li>Confirm moving date and details with your moving company</li>
          <li>Arrange for mail forwarding</li>
          <li>Take photos of your current apartment for the final inspection</li>
          <li>Check building rules for moving hours and procedures</li>
        </ul>
        <h2 class="text-2xl font-bold mt-8 mb-4">2 Weeks Before Moving</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Confirm all reservations (elevator, parking, moving company)</li>
          <li>Pack most of your belongings, leaving only essentials</li>
          <li>Defrost and clean your refrigerator</li>
          <li>Return borrowed items and collect items you've lent</li>
          <li>Arrange for cleaning services if needed</li>
          <li>Prepare an essentials box for moving day</li>
        </ul>
        <h2 class="text-2xl font-bold mt-8 mb-4">1 Week Before Moving</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Finish packing all non-essential items</li>
          <li>Confirm final details with movers</li>
          <li>Pack a suitcase with clothes and toiletries for the first few days</li>
          <li>Dispose of items that can't be moved (hazardous materials, plants)</li>
          <li>Prepare snacks and drinks for moving day</li>
          <li>Set aside important documents and valuables to keep with you</li>
        </ul>
        <h2 class="text-2xl font-bold mt-8 mb-4">Moving Day</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Do a final walkthrough of your apartment</li>
          <li>Check all closets, cabinets, and storage areas</li>
          <li>Take final meter readings for utilities</li>
          <li>Be present to direct movers and answer questions</li>
          <li>Keep important documents and valuables with you</li>
          <li>Do a final inspection before handing over keys</li>
        </ul>
        <h2 class="text-2xl font-bold mt-8 mb-4">Special Considerations for Small Apartments</h2>
        <h3 class="text-xl font-bold mt-6 mb-3">Narrow Staircases and Hallways</h3>
        <p class="mb-4">Small apartments often have challenging access. Professional movers have experience navigating tight spaces and can:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Disassemble furniture to fit through narrow passages</li>
          <li>Use specialized equipment for difficult items</li>
          <li>Protect walls and corners from damage</li>
          <li>Efficiently maneuver items through tight turns</li>
        </ul>
        <h3 class="text-xl font-bold mt-6 mb-3">Limited Parking</h3>
        <p class="mb-4">Urban small apartments often have limited parking. Plan ahead by:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Obtaining parking permits well in advance</li>
          <li>Reserving parking spots if possible</li>
          <li>Scheduling your move during off-peak hours</li>
          <li>Communicating with neighbors about the moving truck</li>
        </ul>
        <h3 class="text-xl font-bold mt-6 mb-3">Efficient Packing for Small Spaces</h3>
        <p class="mb-4">Make the most of limited space with these tips:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Use vacuum bags for clothing and bedding</li>
          <li>Pack items inside drawers and appliances</li>
          <li>Use suitcases for heavy items like books</li>
          <li>Label boxes clearly for easy unpacking</li>
          <li>Keep similar items together</li>
        </ul>
        <h2 class="text-2xl font-bold mt-8 mb-4">After the Move</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Inspect your belongings for any damage</li>
          <li>Unpack essentials first</li>
          <li>Test all utilities and appliances</li>
          <li>Update your address with remaining services</li>
          <li>Meet your new neighbors</li>
          <li>Familiarize yourself with building rules and amenities</li>
        </ul>
        <h2 class="text-2xl font-bold mt-8 mb-4">Why Choose Lamoba for Your Small Apartment Move</h2>
        <p class="mb-4">At Lamoba, we specialize in small apartment moves throughout the Netherlands. Our team understands the unique challenges of moving in urban environments and has the expertise to handle:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Narrow staircases and tight corners</li>
          <li>Buildings without elevators</li>
          <li>Limited parking situations</li>
          <li>Quick, efficient moves to minimize disruption</li>
          <li>Careful handling of furniture and belongings</li>
        </ul>
        <p class="mt-8 text-lg">Ready to make your small apartment move stress-free? Contact Lamoba today for a free quote. Our experienced team will handle every aspect of your move with care and professionalism, ensuring a smooth transition to your new home.</p>
      `,
    },
  }
  const post = id ? blogPosts[id] : null
  if (!post) {
    return (
      <main className="w-full min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Blog Post Not Found</h1>
          <Link to="/blog" className="text-primary hover:underline">
            Return to Blog
          </Link>
        </div>
      </main>
    )
  }
  return (
    <main className="w-full bg-white">
      {/* Back to Blog */}
      <div className="container mx-auto px-4 md:px-8 py-6">
        <Link
          to="/blog"
          className="inline-flex items-center text-primary hover:underline"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Blog
        </Link>
      </div>
      {/* Hero Image */}
      <div className="w-full h-64 md:h-96 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
          }}
        />
      </div>
      {/* Article Content */}
      <article className="container mx-auto px-4 md:px-8 py-12 max-w-4xl">
        {/* Meta Information */}
        <div className="flex items-center gap-6 text-gray-600 mb-6">
          <div className="flex items-center gap-2">
            <Calendar size={18} />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <User size={18} />
            <span>{post.author}</span>
          </div>
        </div>
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold mb-8">{post.title}</h1>
        {/* Content */}
        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{
            __html: post.content,
          }}
        />
        {/* CTA Section */}
        <div className="mt-12 p-8 bg-[#F5F9F2] rounded-xl">
          <h3 className="text-2xl font-bold mb-4">Ready to Move?</h3>
          <p className="text-lg mb-6">
            Get a free quote from Lamoba and experience professional moving
            services in the Netherlands.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/quote"
              className="bg-primary text-white hover:bg-[#567d2f] font-medium py-3 px-6 rounded-lg transition-colors text-center"
            >
              Get Free Quote
            </Link>
            <Link
              to="/contact"
              className="bg-white text-primary border-2 border-primary hover:bg-gray-50 font-medium py-3 px-6 rounded-lg transition-colors text-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </article>
    </main>
  )
}

```

```pages/ContactPage.tsx
import React, { useState, lazy } from 'react'
import { Phone, Mail, MapPin, CheckCircle } from 'lucide-react'
import { MapSection } from '../components/MapSection'
export const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormSubmitted(true)
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      message: '',
    })
  }
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            We're Here to Help.
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Whether you need advice, availability, or a detailed quote, the
            Lamoba team is ready to assist.
          </p>
        </div>
      </section>
      {/* Contact Details & Form */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-8">Contact Details</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone
                    size={24}
                    className="text-primary mr-4 mt-1 flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Phone</h3>
                    <a
                      href="tel:+31643573904"
                      className="text-gray-700 hover:text-primary transition-colors"
                    >
                      +31 6 4357 3904
                    </a>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail
                    size={24}
                    className="text-primary mr-4 mt-1 flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email</h3>
                    <div className="space-y-1">
                      <a
                        href="mailto:info@lamobaverhuisbedrijf.nl"
                        className="text-gray-700 hover:text-primary transition-colors block"
                      >
                        info@lamobaverhuisbedrijf.nl
                      </a>
                      <a
                        href="mailto:quote@lamobaverhuisbedrijf.nl"
                        className="text-gray-700 hover:text-primary transition-colors block"
                      >
                        quote@lamobaverhuisbedrijf.nl
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin
                    size={24}
                    className="text-primary mr-4 mt-1 flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Address</h3>
                    <address className="text-gray-700 not-italic">
                      Utrechtseweg 1A
                      <br />
                      Amersfoort, Netherlands
                    </address>
                  </div>
                </div>
              </div>
              <div className="mt-12">
                <h3 className="font-bold text-xl mb-4">Business Hours</h3>
                <ul className="space-y-2">
                  <li className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>8:00 - 18:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span>
                    <span>9:00 - 15:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </li>
                </ul>
              </div>
              <div className="mt-12">
                <h3 className="font-bold text-xl mb-4">Connect With Us</h3>
                <div className="flex space-x-4">
                  <a
                    href="https://wa.me/31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300"
                  >
                    WhatsApp
                  </a>
                  <a
                    href="#"
                    className="bg-[#3b5998] text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300"
                  >
                    Facebook
                  </a>
                  <a
                    href="#"
                    className="bg-[#E1306C] text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-8">Send Us a Message</h2>
              {formSubmitted ? (
                <div className="bg-[#F5F9F2] p-8 rounded-xl shadow-sm text-center">
                  <CheckCircle
                    size={64}
                    className="text-primary mx-auto mb-4"
                  />
                  <h2 className="text-2xl font-bold mb-4">Message Sent!</h2>
                  <p className="text-gray-700 mb-6">
                    Thank you for reaching out. We'll get back to you as soon as
                    possible.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="btn-primary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6 bg-white rounded-xl shadow-custom p-8"
                >
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-gray-700 font-medium mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-gray-700 font-medium mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-gray-700 font-medium mb-2"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-gray-700 font-medium mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    ></textarea>
                  </div>
                  <div className="text-center">
                    <button type="submit" className="btn-primary px-10">
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* Map Section */}
      <MapSection />
    </main>
  )
}

```

```pages/HomePage.tsx
import React from 'react'
import { Link } from 'react-router-dom'
import {
  Home,
  Building2,
  Briefcase,
  Truck,
  Package,
  Archive,
  ArrowRight,
} from 'lucide-react'
import { TrustBadge } from '../components/TrustBadge'
import { ServiceCard } from '../components/ServiceCard'
import { CTASection } from '../components/CTASection'
import { MapSection } from '../components/MapSection'
export const HomePage = () => {
  const featuredBlogPosts = [
    {
      id: 1,
      title: 'How to Prepare for a Smooth Move in the Netherlands',
      excerpt:
        'Moving to a new home in the Netherlands requires careful planning and preparation. Here are our top tips to ensure a smooth transition.',
      image:
        'https://images.unsplash.com/photo-1600518464441-9306b5986a74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: 'June 15, 2023',
    },
    {
      id: 2,
      title: '5 Packing Mistakes to Avoid',
      excerpt:
        'Packing is one of the most critical aspects of moving. Learn about common mistakes and how to avoid them for a stress-free move.',
      image:
        'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: 'May 28, 2023',
    },
    {
      id: 3,
      title: 'Why Hiring Professionals Saves Time & Stress',
      excerpt:
        'DIY moving might seem cost-effective, but professional movers offer value beyond just transportation. Discover the benefits of hiring experts.',
      image:
        'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: 'April 10, 2023',
    },
  ]
  return (
    <main className="w-full">
      {/* Hero Section with Background Image */}
      <section className="relative bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-16 md:py-24 lg:py-20 overflow-hidden min-h-[500px] md:min-h-[550px] lg:min-h-[600px] flex items-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://uploadthingy.s3.us-west-1.amazonaws.com/mdo2xFjd9tEQGNhsovGNzk/lamoba-hero.png')",
          }}
        ></div>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
        {/* Company Logo Overlay */}
        <div className="absolute top-8 right-8 z-10"></div>
        {/* Content */}
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-2xl md:max-w-3xl lg:max-w-3xl">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 drop-shadow-lg">
              Move with Confidence. Move with Lamoba.
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 drop-shadow-lg">
              Premium moving services across the Netherlands — designed for
              comfort, safety, and peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <Link
                to="/quote"
                className="bg-white text-primary hover:bg-gray-100 font-medium py-3 md:py-4 px-6 md:px-8 rounded-lg transition-all duration-300 shadow-lg text-center text-base md:text-lg"
              >
                Get a Free Quote
              </Link>
              <a
                href="https://wa.me/31643573904"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 md:py-4 px-6 md:px-8 rounded-lg transition-all duration-300 text-center text-base md:text-lg shadow-lg"
              >
                WhatsApp Quick Quote
              </a>
            </div>
          </div>
          {/* Trust Badges */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-12 md:mt-16">
            <TrustBadge text="Trusted Dutch Moving Experts" />
            <TrustBadge text="Safe & Secure Handling" />
            <TrustBadge text="Transparent Pricing" />
            <TrustBadge text="Nationwide Service" />
          </div>
        </div>
      </section>
      {/* About Lamoba Snapshot */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional moving team"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div className="lg:w-1/2 text-center md:text-left">
              <h2 className="section-title">Your Move, Our Responsibility</h2>
              <p className="section-subtitle">
                Lamoba Verhuisbedrijf delivers a smooth, stress-free moving
                experience for homes, apartments, offices, and small transports
                across the Netherlands. We combine professional expertise with
                genuine care, ensuring every item is treated with attention and
                respect.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center text-primary font-medium hover:underline"
              >
                Learn more about us <ArrowRight size={16} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Services Overview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="section-title text-center">Our Services Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
            <ServiceCard
              title="Home Moving"
              description="Carefully planned and professionally executed relocations for houses and family homes."
              icon={<Home size={24} />}
            />
            <ServiceCard
              title="Apartment & Student Moving"
              description="Efficient, fast, and optimized for smaller spaces and tight staircases."
              icon={<Building2 size={24} />}
            />
            <ServiceCard
              title="Office & Business Relocation"
              description="Minimal downtime with precise handling of furniture, electronics, and documents."
              icon={<Briefcase size={24} />}
            />
            <ServiceCard
              title="Man & Van Service"
              description="Perfect for small moves, furniture pickups, or quick deliveries."
              icon={<Truck size={24} />}
            />
            <ServiceCard
              title="Packing & Unpacking Service"
              description="Premium packing materials and skilled packers for maximum safety."
              icon={<Package size={24} />}
            />
            <ServiceCard
              title="Storage Solutions"
              description="Secure short-term and long-term storage for your belongings."
              icon={<Archive size={24} />}
            />
          </div>
        </div>
      </section>
      {/* Starting Prices */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12 mb-12">
            <div className="lg:w-1/2">
              <h2 className="section-title">Starting Prices</h2>
              <p className="text-lg md:text-xl mb-6">
                Clear, honest pricing — no hidden fees.
              </p>
              <img
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Moving pricing and quotes"
                className="rounded-lg shadow-lg w-full"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                }}
              />
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-[#F5F9F2] rounded-xl shadow-custom p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="bg-white rounded-lg p-5 md:p-6 shadow-sm">
                    <h3 className="font-bold text-lg md:text-xl mb-2">
                      Van + Driver (No Carry Help)
                    </h3>
                    <p className="text-2xl md:text-3xl font-bold text-primary mb-2">
                      €55{' '}
                      <span className="text-base md:text-lg text-gray-600 font-normal">
                        per hour
                      </span>
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-5 md:p-6 shadow-sm">
                    <h3 className="font-bold text-lg md:text-xl mb-2">
                      Van + Driver + Help
                    </h3>
                    <p className="text-2xl md:text-3xl font-bold text-primary mb-2">
                      €65{' '}
                      <span className="text-base md:text-lg text-gray-600 font-normal">
                        per hour
                      </span>
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-5 md:p-6 shadow-sm">
                    <h3 className="font-bold text-lg md:text-xl mb-2">
                      Van + 2 Movers
                    </h3>
                    <p className="text-2xl md:text-3xl font-bold text-primary mb-2">
                      €140{' '}
                      <span className="text-base md:text-lg text-gray-600 font-normal">
                        per hour
                      </span>
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-5 md:p-6 shadow-sm">
                    <h3 className="font-bold text-lg md:text-xl mb-2">
                      Complete Home Move (incl. packing)
                    </h3>
                    <p className="text-2xl md:text-3xl font-bold text-primary mb-2">
                      From €900
                    </p>
                  </div>
                </div>
                <p className="mt-6 text-gray-700 text-center text-sm md:text-base">
                  Final pricing depends on distance, volume, floors, and date.
                </p>
                <div className="mt-6 text-center">
                  <Link
                    to="/rates"
                    className="text-primary font-medium hover:underline inline-flex items-center"
                  >
                    View detailed pricing{' '}
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Why Choose Lamoba */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="section-title text-center mb-4">Why Choose Lamoba</h2>
          <p className="text-center text-lg md:text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
            Experience the difference of working with professional movers who
            care about your belongings and your peace of mind.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
            <img
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Professional movers at work"
              className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Moving truck and equipment"
              className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-2">
                Professional Dutch Movers
              </h3>
              <p className="text-gray-700">
                Our team consists of certified, trained moving professionals.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-2">Friendly Service</h3>
              <p className="text-gray-700">
                Respectful handling and communication throughout the process.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-2">
                High-Standard Materials
              </h3>
              <p className="text-gray-700">
                Quality packing materials for maximum protection.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-2">Clean Moving Vans</h3>
              <p className="text-gray-700">
                Well-maintained vehicles for safe transportation.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-2">Always On Schedule</h3>
              <p className="text-gray-700">
                Punctuality and reliability you can count on.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-2">Excellent Reviews</h3>
              <p className="text-gray-700">
                Consistently high customer satisfaction ratings.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Blog Preview Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Moving Tips & Insights</h2>
            <p className="text-xl text-gray-700">
              Expert advice to make your move easier
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredBlogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl shadow-custom overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                  }}
                />
                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-2">{post.date}</p>
                  <h3 className="text-xl font-bold mb-3">{post.title}</h3>
                  <p className="text-gray-700 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <Link
                    to={`/blog/${post.id}`}
                    className="flex items-center text-primary font-medium hover:underline"
                  >
                    Read more <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/blog"
              className="inline-flex items-center text-primary font-medium text-lg hover:underline"
            >
              View all blog posts <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
      {/* Map Section */}
      <MapSection />
      {/* Final CTA */}
      <CTASection
        title="Ready for a seamless move?"
        description="Let our team handle everything."
        primaryButtonText="Request Your Free Quote"
        primaryButtonLink="/quote"
        bgColor="bg-[#F5F9F2]"
      />
    </main>
  )
}

```

```pages/MovingTipsPage.tsx
import React from 'react'
import { CTASection } from '../components/CTASection'
import { PackageCheck, Clock, Trash2, Ruler, Briefcase } from 'lucide-react'
export const MovingTipsPage = () => {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Moving Tips for a Stress-Free Experience
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Expert advice to make your move smooth and efficient.
          </p>
        </div>
      </section>
      {/* Tips Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 gap-12">
            {/* Tip 1 */}
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <PackageCheck size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Pack Smart</h2>
                <p className="text-gray-700 mb-4">
                  Use sturdy boxes, label everything, and wrap fragile items
                  securely.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Invest in quality packing materials – they're worth it
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Label boxes on multiple sides with room and contents
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Use clothing, towels, and linens as padding for fragile
                      items
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Pack heavy items in small boxes, lighter items in larger
                      ones
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Take photos of electronic setups before disconnecting
                    </span>
                  </li>
                </ul>
              </div>
              <div className="md:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Packing boxes for moving"
                  className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover"
                />
              </div>
            </div>
            {/* Tip 2 */}
            <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
              <div className="md:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Clock size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Plan Early</h2>
                <p className="text-gray-700 mb-4">
                  Book your move in advance and create a checklist for the
                  moving week.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Book movers at least 4-6 weeks in advance, especially
                      during peak season
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Create a detailed timeline for the weeks leading up to
                      your move
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Notify relevant parties about your change of address
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Arrange for utilities to be disconnected and connected
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Schedule a cleaning service for your old and new home
                    </span>
                  </li>
                </ul>
              </div>
              <div className="md:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Planning a move with calendar"
                  className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover"
                />
              </div>
            </div>
            {/* Tip 3 */}
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Trash2 size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  Declutter Before Moving
                </h2>
                <p className="text-gray-700 mb-4">
                  Save time and space by removing items you no longer need.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Sort items into keep, donate, sell, and discard categories
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Hold a garage sale or list items online before moving
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Donate usable items to charity organizations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Dispose of hazardous materials properly</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Use the "one-year rule": if you haven't used it in a year,
                      consider letting it go
                    </span>
                  </li>
                </ul>
              </div>
              <div className="md:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Decluttering before moving"
                  className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover"
                />
              </div>
            </div>
            {/* Tip 4 */}
            <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
              <div className="md:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Ruler size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Measure First</h2>
                <p className="text-gray-700 mb-4">
                  Ensure furniture fits through staircases, door frames, and
                  elevators.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Measure all doorways, hallways, and stairwells in both
                      locations
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Know the dimensions of large furniture pieces</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Create a floor plan for your new space to plan furniture
                      placement
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Consider which furniture may need disassembly</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Check elevator dimensions and availability if applicable
                    </span>
                  </li>
                </ul>
              </div>
              <div className="md:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Measuring furniture"
                  className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover"
                />
              </div>
            </div>
            {/* Tip 5 */}
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Briefcase size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  Keep Essentials Separate
                </h2>
                <p className="text-gray-700 mb-4">
                  Prepare a bag with important documents, chargers, toiletries,
                  and clothes.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Pack a suitcase with 2-3 days of clothing and personal
                      items
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Keep important documents in a secure folder or portfolio
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Have medications easily accessible</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Prepare a "first night" box with bedding, towels, and
                      basic toiletries
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Keep electronic devices, chargers, and valuable items with
                      you
                    </span>
                  </li>
                </ul>
              </div>
              <div className="md:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Essential items for moving"
                  className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <CTASection
        title="Need professional help with your move?"
        description="Let our experts handle the logistics while you focus on settling into your new home."
        primaryButtonText="Get a Free Quote"
        primaryButtonLink="/quote"
      />
    </main>
  )
}

```

```pages/QuotePage.tsx
import React, { useState } from 'react'
import { CheckCircle } from 'lucide-react'
export const QuotePage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    movingDate: '',
    pickupAddress: '',
    deliveryAddress: '',
    pickupFloor: '',
    deliveryFloor: '',
    moveType: '',
    items: '',
    agreeTerms: false,
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real implementation, you would send this data to your backend
    console.log('Form submitted:', formData)
    setFormSubmitted(true)
    // Reset form after submission
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      movingDate: '',
      pickupAddress: '',
      deliveryAddress: '',
      pickupFloor: '',
      deliveryFloor: '',
      moveType: '',
      items: '',
      agreeTerms: false,
    })
  }
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Request Your Free Moving Quote
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Receive a tailored price estimate within 24 hours.
          </p>
        </div>
      </section>
      {/* Form Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            {formSubmitted ? (
              <div className="bg-[#F5F9F2] p-8 rounded-xl shadow-sm text-center">
                <CheckCircle size={64} className="text-primary mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-4">Thank You!</h2>
                <p className="text-gray-700 mb-6">
                  Your quote request has been submitted successfully. We'll get
                  back to you within 24 hours with a personalized estimate.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="btn-primary"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-custom p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="movingDate"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Moving Date *
                      </label>
                      <input
                        type="date"
                        id="movingDate"
                        name="movingDate"
                        value={formData.movingDate}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pickupAddress"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Pickup Address (NL) *
                      </label>
                      <input
                        type="text"
                        id="pickupAddress"
                        name="pickupAddress"
                        value={formData.pickupAddress}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="deliveryAddress"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Delivery Address (NL) *
                      </label>
                      <input
                        type="text"
                        id="deliveryAddress"
                        name="deliveryAddress"
                        value={formData.deliveryAddress}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pickupFloor"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Pickup Floor *
                      </label>
                      <select
                        id="pickupFloor"
                        name="pickupFloor"
                        value={formData.pickupFloor}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Select floor</option>
                        <option value="Ground floor">Ground floor</option>
                        <option value="1st floor">1st floor</option>
                        <option value="2nd floor">2nd floor</option>
                        <option value="3rd floor">3rd floor</option>
                        <option value="4th floor">4th floor</option>
                        <option value="5th floor or higher">
                          5th floor or higher
                        </option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="deliveryFloor"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Delivery Floor *
                      </label>
                      <select
                        id="deliveryFloor"
                        name="deliveryFloor"
                        value={formData.deliveryFloor}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Select floor</option>
                        <option value="Ground floor">Ground floor</option>
                        <option value="1st floor">1st floor</option>
                        <option value="2nd floor">2nd floor</option>
                        <option value="3rd floor">3rd floor</option>
                        <option value="4th floor">4th floor</option>
                        <option value="5th floor or higher">
                          5th floor or higher
                        </option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="moveType"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Type of Move *
                      </label>
                      <select
                        id="moveType"
                        name="moveType"
                        value={formData.moveType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Select move type</option>
                        <option value="House">House</option>
                        <option value="Apartment">Apartment</option>
                        <option value="Office">Office</option>
                        <option value="Small Move">Small Move</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label
                        htmlFor="items"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        List of Items *
                      </label>
                      <textarea
                        id="items"
                        name="items"
                        value={formData.items}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Please list the main items you need to move..."
                      ></textarea>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="agreeTerms"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      required
                      className="mt-1 mr-2"
                    />
                    <label htmlFor="agreeTerms" className="text-gray-700">
                      I agree to the{' '}
                      <a href="/terms" className="text-primary hover:underline">
                        Terms and Conditions
                      </a>
                    </label>
                  </div>
                  <div className="text-center">
                    <button type="submit" className="btn-primary px-10">
                      Get My Free Quote
                    </button>
                  </div>
                </form>
              </div>
            )}
            <div className="mt-12 p-6 bg-[#F5F9F2] rounded-lg text-center">
              <p className="font-medium">
                For instant reply, contact us via WhatsApp or phone.
              </p>
              <div className="flex justify-center gap-4 mt-4">
                <a
                  href="https://wa.me/31643573904"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300"
                >
                  WhatsApp
                </a>
                <a
                  href="tel:+31643573904"
                  className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300"
                >
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

```

```pages/RatesPage.tsx
import React from 'react'
import { CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
export const RatesPage = () => {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Clear Pricing. Honest Service.
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Transparent rates with no hidden fees or surprises.
          </p>
        </div>
      </section>
      {/* Pricing Tables */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="section-title text-center mb-12">
            Local Moving Rates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="bg-white rounded-xl shadow-custom overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-[#F5F9F2] p-6 text-center">
                <h3 className="font-bold text-xl">Van + Driver</h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-primary mb-2">€55</p>
                <p className="text-gray-600 mb-6">per hour</p>
                <ul className="text-left space-y-3 mb-6">
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Professional driver</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Clean, well-maintained van</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Basic moving equipment</span>
                  </li>
                  <li className="flex items-start opacity-50">
                    <CheckCircle
                      size={18}
                      className="text-gray-400 mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>No carrying assistance</span>
                  </li>
                </ul>
                <Link to="/quote" className="btn-primary block w-full">
                  Get a Quote
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-custom overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-[#F5F9F2] p-6 text-center">
                <h3 className="font-bold text-xl">Van + Driver + Help</h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-primary mb-2">€65</p>
                <p className="text-gray-600 mb-6">per hour</p>
                <ul className="text-left space-y-3 mb-6">
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Professional driver</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Clean, well-maintained van</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Basic moving equipment</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>One carrying assistant</span>
                  </li>
                </ul>
                <Link to="/quote" className="btn-primary block w-full">
                  Get a Quote
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-custom overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-[#F5F9F2] p-6 text-center">
                <h3 className="font-bold text-xl">Van + 2 Movers</h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-primary mb-2">€140</p>
                <p className="text-gray-600 mb-6">per hour</p>
                <ul className="text-left space-y-3 mb-6">
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Professional driver</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Clean, well-maintained van</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Full moving equipment</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Two professional movers</span>
                  </li>
                </ul>
                <Link to="/quote" className="btn-primary block w-full">
                  Get a Quote
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-custom overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-[#F5F9F2] p-6 text-center">
                <h3 className="font-bold text-xl">Complete Home Move</h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-primary mb-2">
                  From €900
                </p>
                <p className="text-gray-600 mb-6">full service</p>
                <ul className="text-left space-y-3 mb-6">
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Full moving team</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Packing service included</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>All materials provided</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle
                      size={18}
                      className="text-primary mr-2 mt-0.5 flex-shrink-0"
                    />
                    <span>Furniture assembly/disassembly</span>
                  </li>
                </ul>
                <Link to="/quote" className="btn-primary block w-full">
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Optional Add-Ons */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="section-title text-center mb-12">Optional Add-Ons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-3">Packing & Unpacking</h3>
              <p className="text-gray-700">
                Professional packing service with high-quality materials.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-3">Furniture Assembly</h3>
              <p className="text-gray-700">
                Disassembly and reassembly of furniture items.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-3">Extra Movers</h3>
              <p className="text-gray-700">
                Additional professional movers for larger moves.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-3">Extra Materials</h3>
              <p className="text-gray-700">
                Additional blankets, shrink wrap, and protective covers.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Pricing Disclaimer */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto bg-[#F5F9F2] p-8 rounded-xl shadow-sm">
            <h3 className="font-bold text-xl mb-4">Pricing Disclaimer</h3>
            <p className="text-gray-700 mb-0">
              Prices depend on distance, floors, parking access, special items,
              and total volume. You will always receive a clear quote before the
              move begins.
            </p>
          </div>
          <div className="text-center mt-12">
            <Link to="/quote" className="btn-primary">
              Request Personalized Quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

```

```pages/ServicesPage.tsx
import React from 'react'
import {
  Home,
  Building2,
  Briefcase,
  Truck,
  Package,
  Archive,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { CTASection } from '../components/CTASection'
export const ServicesPage = () => {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Professional moving services tailored to your specific needs.
          </p>
        </div>
      </section>
      {/* Services List */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 gap-12 md:gap-16">
            {/* Home Moving */}
            <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Home size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Home Moving Service</h2>
                <p className="text-gray-700 mb-4">
                  Safe, structured, and perfectly coordinated moves for family
                  houses and multi-floor homes.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Careful handling of valuable and fragile items</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Proper protection for floors and doorways</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Furniture disassembly and reassembly</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Strategic loading for maximum space efficiency</span>
                  </li>
                </ul>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quote" className="btn-primary text-center">
                    Get a Quote
                  </Link>
                  <a
                    href="https://wa.me/31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
              <div className="lg:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1464082354059-27db6ce50048?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Home moving service"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>
            {/* Apartment & Student Moves */}
            <div className="flex flex-col lg:flex-row-reverse gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Building2 size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  Apartment & Student Moves
                </h2>
                <p className="text-gray-700 mb-4">
                  Fast, flexible, and ideal for small spaces, upper floors, and
                  city relocations.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Experience with narrow staircases and elevators</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Efficient packing for small spaces</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Quick turnaround times</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Student-friendly rates and scheduling</span>
                  </li>
                </ul>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quote" className="btn-primary text-center">
                    Get a Quote
                  </Link>
                  <a
                    href="https://wa.me/31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
              <div className="lg:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Apartment moving service"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>
            {/* Office Moving */}
            <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Briefcase size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Office Moving</h2>
                <p className="text-gray-700 mb-4">
                  Secure handling of office furniture, IT equipment, and
                  sensitive documents.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Weekend and after-hours service to minimize business
                      disruption
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>IT equipment handling with proper protection</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Organized labeling system for quick setup</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Confidential document handling</span>
                  </li>
                </ul>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quote" className="btn-primary text-center">
                    Get a Quote
                  </Link>
                  <a
                    href="https://wa.me/31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
              <div className="lg:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Office moving service"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>
            {/* Man & Van */}
            <div className="flex flex-col lg:flex-row-reverse gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Truck size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Man & Van</h2>
                <p className="text-gray-700 mb-4">
                  Budget-friendly option for small moves, furniture items, or
                  one-off transport.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Flexible scheduling, even on short notice</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Perfect for single item transport</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Hourly rates with no minimum time requirement</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Professional driver with loading assistance</span>
                  </li>
                </ul>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quote" className="btn-primary text-center">
                    Get a Quote
                  </Link>
                  <a
                    href="https://wa.me/31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
              <div className="lg:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Man and van service"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>
            {/* Packing Service */}
            <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Package size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Packing Service</h2>
                <p className="text-gray-700 mb-4">
                  We pack, wrap, label, and protect every item with
                  professional-grade materials.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      High-quality boxes, bubble wrap, and packing paper
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Special protection for fragile items</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Organized labeling system</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Unpacking service available</span>
                  </li>
                </ul>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quote" className="btn-primary text-center">
                    Get a Quote
                  </Link>
                  <a
                    href="https://wa.me/31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
              <div className="lg:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Packing service"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>
            {/* Storage Service */}
            <div className="flex flex-col lg:flex-row-reverse gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Archive size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Storage Service</h2>
                <p className="text-gray-700 mb-4">
                  Clean, secure storage units available for temporary or
                  long-term needs.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Climate-controlled facilities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>24/7 security monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Flexible rental periods</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Easy access when you need it</span>
                  </li>
                </ul>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quote" className="btn-primary text-center">
                    Get a Quote
                  </Link>
                  <a
                    href="https://wa.me/31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
              <div className="lg:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Storage service"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <CTASection
        title="Need help with your move?"
        description="Contact us today for a personalized service quote."
        primaryButtonText="Get a Free Quote"
        primaryButtonLink="/quote"
      />
    </main>
  )
}

```

```pages/TermsPage.tsx
import React from 'react';
export const TermsPage = () => {
  return <main className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-16">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Terms & Conditions
          </h1>
        </div>
      </section>
      {/* Terms Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Booking Policy</h2>
              <p className="text-gray-700 mb-4">
                To secure a moving date with Lamoba Verhuisbedrijf, we require a
                booking confirmation and deposit. The deposit amount will be
                specified in your quote and will be deducted from your final
                invoice.
              </p>
              <p className="text-gray-700">
                Bookings are confirmed once the deposit has been received and a
                confirmation email has been sent to you. We recommend booking at
                least 4-6 weeks in advance, especially during peak moving
                seasons.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Payment Policy</h2>
              <p className="text-gray-700 mb-4">
                The remaining balance is due upon completion of the move. We
                accept bank transfers, credit cards, and debit cards. Cash
                payments are also accepted.
              </p>
              <p className="text-gray-700">
                For moves exceeding €1000, we may request an additional interim
                payment. All pricing is inclusive of VAT unless otherwise
                specified.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Cancellation Policy</h2>
              <p className="text-gray-700 mb-4">
                We understand that plans can change. Our cancellation policy is
                as follows:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li>
                  Cancellation more than 14 days before the scheduled move: Full
                  refund of deposit
                </li>
                <li>
                  Cancellation 7-14 days before the scheduled move: 50% refund
                  of deposit
                </li>
                <li>
                  Cancellation less than 7 days before the scheduled move: No
                  refund of deposit
                </li>
              </ul>
              <p className="text-gray-700">
                In case of extreme weather conditions or other circumstances
                beyond our control that make the move unsafe, we reserve the
                right to reschedule without additional fees.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Liability & Insurance</h2>
              <p className="text-gray-700 mb-4">
                Lamoba Verhuisbedrijf carries comprehensive insurance that
                covers your belongings during the move. However, our liability
                is limited to the following:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li>Items packed by our team: Full coverage for damage</li>
                <li>
                  Items packed by the customer: Limited liability, subject to
                  proper packing standards
                </li>
                <li>Pre-existing damage: Not covered</li>
                <li>
                  Extremely fragile or valuable items: Special arrangements must
                  be made in advance
                </li>
              </ul>
              <p className="text-gray-700">
                We recommend informing us about any items of exceptional value
                before the move.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Excluded Items</h2>
              <p className="text-gray-700 mb-4">
                For safety and legal reasons, we cannot transport the following
                items:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Hazardous materials (flammable, explosive, corrosive)</li>
                <li>Illegal substances or items</li>
                <li>Perishable food items</li>
                <li>Plants (unless specifically arranged)</li>
                <li>Pets or animals</li>
              </ul>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Damage Reporting</h2>
              <p className="text-gray-700 mb-4">
                Any damage must be reported within 7 days of the completion of
                your move. Please document the damage with photographs and
                provide a written description.
              </p>
              <p className="text-gray-700">
                Our team will assess the damage and respond within 5 business
                days with a resolution plan.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Privacy Protection</h2>
              <p className="text-gray-700 mb-4">
                Lamoba Verhuisbedrijf respects your privacy and handles your
                personal information in accordance with GDPR regulations. We
                collect only the information necessary to provide our services
                and do not share your data with third parties unless required by
                law.
              </p>
              <p className="text-gray-700">
                You may request access to your personal data or request deletion
                at any time by contacting our office.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                Customer Responsibilities
              </h2>
              <p className="text-gray-700 mb-4">
                To ensure a smooth move, we ask that you:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li>
                  Provide accurate information about the move, including access
                  restrictions
                </li>
                <li>Ensure parking availability for our moving vehicles</li>
                <li>
                  Be present or have a representative available during the move
                </li>
                <li>
                  Secure any necessary permits or permissions (elevator
                  reservations, parking permits)
                </li>
                <li>
                  Inform us about fragile or special items that need extra care
                </li>
              </ul>
              <p className="text-gray-700">
                Failure to meet these responsibilities may result in additional
                charges or delays.
              </p>
            </div>
            <div>
              <p className="text-gray-700 italic">
                These terms and conditions were last updated on June 1, 2023.
                Lamoba Verhuisbedrijf reserves the right to update these terms
                at any time. Customers will be notified of any significant
                changes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>;
};
```

```tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#64963C",
        secondary: "#649060",
        black: "#000000",
        white: "#FFFFFF",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'custom': '0 4px 20px rgba(0, 0, 0, 0.08)',
      }
    },
  },
  plugins: [],
}
```

```components/MapSection.tsx
import React, { lazy } from 'react'
export const MapSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Location</h2>
        <div className="rounded-xl overflow-hidden shadow-lg h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2447.9381746033864!2d5.380853676094227!3d52.15363406329035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c646a0800f4f87%3A0xa02d24d794c3536e!2sUtrechtseweg%201-A%2C%203811%20NA%20Amersfoort%2C%20Netherlands!5e0!3m2!1sen!2sch!4v1763685812942!5m2!1sen!2sch"
            width="100%"
            height="100%"
            style={{
              border: 0,
            }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lamoba Verhuisbedrijf Location"
          ></iframe>
        </div>
      </div>
    </section>
  )
}

```

```pages/PrivacyPage.tsx
import React, { Children } from 'react'
export const PrivacyPage = () => {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-16">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Privacy Policy
          </h1>
        </div>
      </section>
      {/* Privacy Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Introduction</h2>
              <p className="text-gray-700 mb-4">
                Lamoba Verhuisbedrijf ("we", "our", or "us") is committed to
                protecting your privacy and personal data. This Privacy Policy
                explains how we collect, use, and safeguard your information in
                compliance with the General Data Protection Regulation (GDPR)
                and Dutch privacy laws.
              </p>
              <p className="text-gray-700">
                By using our services or providing us with your personal
                information, you consent to the practices described in this
                policy.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                Information We Collect
              </h2>
              <p className="text-gray-700 mb-4">
                We collect information that you provide directly to us when you:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li>Request a quote or book our moving services</li>
                <li>Contact us via phone, email, or our website</li>
                <li>Subscribe to our newsletter or marketing communications</li>
                <li>Provide feedback or reviews</li>
              </ul>
              <p className="text-gray-700 mb-4">
                The types of personal information we may collect include:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Name and contact information (email, phone number)</li>
                <li>Address information (pickup and delivery locations)</li>
                <li>Moving date and service preferences</li>
                <li>Payment information</li>
                <li>Communication records (emails, phone calls, messages)</li>
              </ul>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                How We Use Your Information
              </h2>
              <p className="text-gray-700 mb-4">
                We use your personal information for the following purposes:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>To provide and deliver our moving services</li>
                <li>To process your quotes and bookings</li>
                <li>To communicate with you about your move</li>
                <li>
                  To send you service updates, confirmations, and reminders
                </li>
                <li>To process payments and prevent fraud</li>
                <li>To improve our services and customer experience</li>
                <li>
                  To send marketing communications (only with your consent)
                </li>
                <li>To comply with legal obligations</li>
              </ul>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                Legal Basis for Processing
              </h2>
              <p className="text-gray-700 mb-4">
                Under GDPR, we process your personal data based on:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>
                  <strong>Contract performance:</strong> Processing necessary to
                  fulfill our moving services contract with you
                </li>
                <li>
                  <strong>Legitimate interests:</strong> For improving our
                  services and business operations
                </li>
                <li>
                  <strong>Consent:</strong> For marketing communications and
                  non-essential cookies
                </li>
                <li>
                  <strong>Legal obligations:</strong> For tax, accounting, and
                  regulatory compliance
                </li>
              </ul>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                Data Sharing and Disclosure
              </h2>
              <p className="text-gray-700 mb-4">
                We do not sell your personal information. We may share your data
                with:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li>
                  <strong>Service providers:</strong> Payment processors,
                  insurance providers, and IT service providers who help us
                  operate our business
                </li>
                <li>
                  <strong>Legal authorities:</strong> When required by law or to
                  protect our rights
                </li>
                <li>
                  <strong>Business transfers:</strong> In the event of a merger,
                  acquisition, or sale of assets
                </li>
              </ul>
              <p className="text-gray-700">
                All third parties are required to maintain the confidentiality
                and security of your personal information.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Data Retention</h2>
              <p className="text-gray-700 mb-4">
                We retain your personal information for as long as necessary to:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li>Provide our services to you</li>
                <li>
                  Comply with legal and tax obligations (typically 7 years)
                </li>
                <li>Resolve disputes and enforce our agreements</li>
              </ul>
              <p className="text-gray-700">
                After this period, we will securely delete or anonymize your
                information.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                Your Rights Under GDPR
              </h2>
              <p className="text-gray-700 mb-4">
                As a data subject in the EU/Netherlands, you have the following
                rights:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li>
                  <strong>Right to access:</strong> Request a copy of your
                  personal data
                </li>
                <li>
                  <strong>Right to rectification:</strong> Correct inaccurate or
                  incomplete data
                </li>
                <li>
                  <strong>Right to erasure:</strong> Request deletion of your
                  data ("right to be forgotten")
                </li>
                <li>
                  <strong>Right to restriction:</strong> Limit how we use your
                  data
                </li>
                <li>
                  <strong>Right to data portability:</strong> Receive your data
                  in a structured format
                </li>
                <li>
                  <strong>Right to object:</strong> Object to processing based
                  on legitimate interests
                </li>
                <li>
                  <strong>Right to withdraw consent:</strong> For marketing
                  communications at any time
                </li>
              </ul>
              <p className="text-gray-700">
                To exercise any of these rights, please contact us at{' '}
                <a
                  href="mailto:info@lamobaverhuisbedrijf.nl"
                  className="text-primary hover:underline"
                >
                  info@lamobaverhuisbedrijf.nl
                </a>
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Data Security</h2>
              <p className="text-gray-700 mb-4">
                We implement appropriate technical and organizational measures
                to protect your personal information against unauthorized
                access, alteration, disclosure, or destruction. These measures
                include:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Secure data storage and encryption</li>
                <li>Access controls and authentication</li>
                <li>Regular security assessments</li>
                <li>Employee training on data protection</li>
              </ul>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Cookies and Tracking</h2>
              <p className="text-gray-700 mb-4">
                Our website may use cookies and similar tracking technologies to
                enhance your experience. We use:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li>
                  <strong>Essential cookies:</strong> Required for website
                  functionality
                </li>
                <li>
                  <strong>Analytics cookies:</strong> To understand how visitors
                  use our site
                </li>
                <li>
                  <strong>Marketing cookies:</strong> To deliver relevant
                  advertising (with your consent)
                </li>
              </ul>
              <p className="text-gray-700">
                You can control cookie preferences through your browser
                settings.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                International Data Transfers
              </h2>
              <p className="text-gray-700">
                Your data is primarily stored and processed within the European
                Union. If we transfer data outside the EU, we ensure appropriate
                safeguards are in place, such as Standard Contractual Clauses
                approved by the European Commission.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Children's Privacy</h2>
              <p className="text-gray-700">
                Our services are not directed to individuals under the age of
                16. We do not knowingly collect personal information from
                children. If you believe we have collected information from a
                child, please contact us immediately.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                Changes to This Policy
              </h2>
              <p className="text-gray-700">
                We may update this Privacy Policy from time to time to reflect
                changes in our practices or legal requirements. We will notify
                you of any significant changes by posting the new policy on our
                website and updating the "Last Updated" date below.
              </p>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions about this Privacy Policy or wish to
                exercise your rights, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2">
                  <strong>Lamoba Verhuisbedrijf</strong>
                </p>
                <p className="text-gray-700 mb-2">
                  Utrechtseweg 1A, Amersfoort, Netherlands
                </p>
                <p className="text-gray-700 mb-2">
                  Email:{' '}
                  <a
                    href="mailto:info@lamobaverhuisbedrijf.nl"
                    className="text-primary hover:underline"
                  >
                    info@lamobaverhuisbedrijf.nl
                  </a>
                </p>
                <p className="text-gray-700">
                  Phone:{' '}
                  <a
                    href="tel:+31643573904"
                    className="text-primary hover:underline"
                  >
                    +31 6 4357 3904
                  </a>
                </p>
              </div>
            </div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Supervisory Authority</h2>
              <p className="text-gray-700 mb-4">
                If you believe your data protection rights have been violated,
                you have the right to lodge a complaint with the Dutch Data
                Protection Authority (Autoriteit Persoonsgegevens):
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2">
                  <strong>Autoriteit Persoonsgegevens</strong>
                </p>
                <p className="text-gray-700 mb-2">
                  Postbus 93374, 2509 AJ Den Haag
                </p>
                <p className="text-gray-700">
                  Website:{' '}
                  <a
                    href="https://autoriteitpersoonsgegevens.nl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    autoriteitpersoonsgegevens.nl
                  </a>
                </p>
              </div>
            </div>
            <div>
              <p className="text-gray-700 italic">Last updated: June 1, 2023</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

```
