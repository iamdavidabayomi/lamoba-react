import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
export const Footer = () => {
  return <footer className="bg-[#F5F9F2] pt-16 pb-8">
    <div className="container mx-auto px-4 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <div>
          <img src="/logo.png" alt="Lamoba Verhuisbedrijf Logo" className="h-16 mb-4" />
          <p className="text-gray-700 mb-4">
            Premium verhuisdiensten in heel Nederland, ontworpen voor comfort, veiligheid en gemoedsrust.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-primary hover:text-secondary transition-colors" aria-label="Facebook">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-primary hover:text-secondary transition-colors" aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-primary hover:text-secondary transition-colors" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4">Snelle Links</h3>
          <ul className="space-y-2">
            {/* <li>
                <Link to="/" className="text-gray-700 hover:text-primary transition-colors">
                  Home
                </Link>
              </li> */}
            <li>
              <Link to="/about" className="text-gray-700 hover:text-primary transition-colors">
                Over Ons
              </Link>
            </li>
            <li>
              <Link to="/services" className="text-gray-700 hover:text-primary transition-colors">
                Diensten
              </Link>
            </li>
            <li>
              <Link to="/rates" className="text-gray-700 hover:text-primary transition-colors">
                Tarieven
              </Link>
            </li>
            <li>
              <Link to="/quote" className="text-gray-700 hover:text-primary transition-colors">
                Offerte Aanvragen
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-700 hover:text-primary transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4">Onze Diensten</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/services" className="text-gray-700 hover:text-primary transition-colors">
                Woningverhuizing
              </Link>
            </li>
            <li>
              <Link to="/services" className="text-gray-700 hover:text-primary transition-colors">
                Appartement- & Studentenverhuizing
              </Link>
            </li>
            <li>
              <Link to="/services" className="text-gray-700 hover:text-primary transition-colors">
                Kantoor- & Bedrijfsverhuizing
              </Link>
            </li>
            <li>
              <Link to="/services" className="text-gray-700 hover:text-primary transition-colors">
                Man & Van Service
              </Link>
            </li>
            <li>
              <Link to="/services" className="text-gray-700 hover:text-primary transition-colors">
                Inpakken & Uitpakken
              </Link>
            </li>
            <li>
              <Link to="/services" className="text-gray-700 hover:text-primary transition-colors">
                Opslagoplossingen
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4">Neem Contact Op</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <Phone size={20} className="text-primary mr-2 mt-1 flex-shrink-0" />
              <a href="tel:+31657088522" className="text-gray-700 hover:text-primary transition-colors">
                (06) 57 08 85 22
              </a>
            </li>
            <li className="flex items-start">
              <Mail size={20} className="text-primary mr-2 mt-1 flex-shrink-0" />
              <a href="mailto:info@lamobaverhuisbedrijf.nl" className="text-gray-700 hover:text-primary transition-colors">
                info@lamobaverhuisbedrijf.nl
              </a>
            </li>
            <li className="flex items-start">
              <MapPin size={20} className="text-primary mr-2 mt-1 flex-shrink-0" />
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
          © {new Date().getFullYear()} Lamoba Verhuisbedrijf. Alle rechten voorbehouden.
        </p>
        <div className="flex space-x-4 text-sm">
          <Link to="/terms" className="text-gray-600 hover:text-primary transition-colors">
            Algemene Voorwaarden
          </Link>
          <Link to="/privacy" className="text-gray-600 hover:text-primary transition-colors">
            Privacybeleid
          </Link>
        </div>
      </div>
    </div>
  </footer>;
};