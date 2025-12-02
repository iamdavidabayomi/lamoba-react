import { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle } from 'lucide-react';
import { MapSection } from '../components/MapSection';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormSubmitted(true);
    setFormData({ fullName: '', email: '', phone: '', message: '' });
  };

  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            We staan voor u klaar.
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Of u nu advies, beschikbaarheid of een gedetailleerde offerte nodig heeft —
            het Lamoba-team helpt u graag verder.
          </p>
        </div>
      </section>

      {/* Contact Details & Form */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Side */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Contactgegevens</h2>

              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone size={24} className="text-primary mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Telefoon</h3>
                    <a href="tel:+31657088522" className="text-gray-700 hover:text-primary transition-colors">
                      (06) 57 08 85 22
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail size={24} className="text-primary mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">E-mail</h3>
                    <div className="space-y-1">
                      <a href="mailto:info@lamobaverhuisbedrijf.nl" className="text-gray-700 hover:text-primary transition-colors block">
                        info@lamobaverhuisbedrijf.nl
                      </a>
                      <a href="mailto:quote@lamobaverhuisbedrijf.nl" className="text-gray-700 hover:text-primary transition-colors block">
                        quote@lamobaverhuisbedrijf.nl
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin size={24} className="text-primary mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Adres</h3>
                    <address className="text-gray-700 not-italic">
                      Utrechtseweg 1A <br />
                      Amersfoort, Nederland
                    </address>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="mt-12">
                <h3 className="font-bold text-xl mb-4">Openingstijden</h3>
                <ul className="space-y-2">
                  <li className="flex justify-between">
                    <span>Maandag - Zondag</span>
                    <span>24/7 Geopend</span>
                  </li>
                </ul>
              </div>

              {/* Socials */}
              <div className="mt-12">
                <h3 className="font-bold text-xl mb-4">Volg Ons</h3>
                <div className="flex space-x-4">
                  <a
                    href="https://wa.me/+31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300"
                  >
                    WhatsApp
                  </a>
                  <a className="bg-[#3b5998] text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300">
                    Facebook
                  </a>
                  <a className="bg-[#E1306C] text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300">
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side: Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Stuur ons een bericht</h2>

              {formSubmitted ? (
                <div className="bg-[#F5F9F2] p-8 rounded-xl shadow-sm text-center">
                  <CheckCircle size={64} className="text-primary mx-auto mb-4" />
                  <h2 className="text-2xl font-bold mb-4">Bericht verstuurd!</h2>
                  <p className="text-gray-700 mb-6">
                    Bedankt voor uw bericht. We nemen zo snel mogelijk contact met u op.
                  </p>
                  <button onClick={() => setFormSubmitted(false)} className="btn-primary">
                    Nog een bericht sturen
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 bg-white rounded-xl shadow-custom p-8">
                  <div>
                    <label htmlFor="fullName" className="block text-gray-700 font-medium mb-2">
                      Volledige naam *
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
                    <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                      E-mail *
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
                    <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                      Telefoon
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
                    <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                      Bericht *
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
                      Bericht Versturen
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
  );
};
