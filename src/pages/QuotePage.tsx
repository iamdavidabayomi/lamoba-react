import React, { useState } from 'react';
import { CheckCircle } from 'lucide-react';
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
    promoCode: ''
  });
  const [promoApplied, setPromoApplied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const {
      name,
      value,
      type
    } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    if (name === 'promoCode') {
      const code = value.toUpperCase();
      setFormData(prev => ({ ...prev, [name]: code }));
      if (code === 'WINTER15') {
        setPromoApplied(true);
      } else {
        setPromoApplied(false);
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, you would send this data to your backend
    console.log('Form submitted:', formData);
    setFormSubmitted(true);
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
      promoCode: ''
    });
    setPromoApplied(false);
  };
  return <main className="w-full">
    {/* Hero Section */}
    <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Vraag uw Gratis Verhuisofferte Aan
        </h1>
        <p className="text-xl max-w-3xl mx-auto">
          Ontvang binnen 24 uur een op maat gemaakte prijsindicatie.
        </p>
      </div>
    </section>
    {/* Form Section */}
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          {formSubmitted ? <div className="bg-[#F5F9F2] p-8 rounded-xl shadow-sm text-center">
            <CheckCircle size={64} className="text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Bedankt!</h2>
            <p className="text-gray-700 mb-6">
              Uw offerteaanvraag is succesvol verstuurd. Wij nemen binnen 24 uur contact met u op met een persoonlijke prijsindicatie.
            </p>
            <button onClick={() => setFormSubmitted(false)} className="btn-primary">
              Nog een aanvraag indienen
            </button>
          </div> : <div className="bg-white rounded-xl shadow-custom p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="block text-gray-700 font-medium mb-2">
                    Volledige Naam *
                  </label>
                  <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                    E-mailadres *
                  </label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                    Telefoonnummer *
                  </label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label htmlFor="movingDate" className="block text-gray-700 font-medium mb-2">
                    Verhuisdatum *
                  </label>
                  <input type="date" id="movingDate" name="movingDate" value={formData.movingDate} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label htmlFor="pickupAddress" className="block text-gray-700 font-medium mb-2">
                    Ophaaladres (NL) *
                  </label>
                  <input type="text" id="pickupAddress" name="pickupAddress" value={formData.pickupAddress} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label htmlFor="deliveryAddress" className="block text-gray-700 font-medium mb-2">
                    Afleveradres (NL) *
                  </label>
                  <input type="text" id="deliveryAddress" name="deliveryAddress" value={formData.deliveryAddress} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label htmlFor="pickupFloor" className="block text-gray-700 font-medium mb-2">
                    Verdieping Ophaaladres *
                  </label>
                  <select id="pickupFloor" name="pickupFloor" value={formData.pickupFloor} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="">Selecteer verdieping</option>
                    <option value="Begane grond">Begane grond</option>
                    <option value="1e verdieping">1e verdieping</option>
                    <option value="2e verdieping">2e verdieping</option>
                    <option value="3e verdieping">3e verdieping</option>
                    <option value="4e verdieping">4e verdieping</option>
                    <option value="5e verdieping of hoger">
                      5e verdieping of hoger
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="deliveryFloor" className="block text-gray-700 font-medium mb-2">
                    Verdieping Afleveradres *
                  </label>
                  <select id="deliveryFloor" name="deliveryFloor" value={formData.deliveryFloor} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="">Selecteer verdieping</option>
                    <option value="Begane grond">Begane grond</option>
                    <option value="1e verdieping">1e verdieping</option>
                    <option value="2e verdieping">2e verdieping</option>
                    <option value="3e verdieping">3e verdieping</option>
                    <option value="4e verdieping">4e verdieping</option>
                    <option value="5e verdieping of hoger">
                      5e verdieping of hoger
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="moveType" className="block text-gray-700 font-medium mb-2">
                    Type Verhuizing *
                  </label>
                  <select id="moveType" name="moveType" value={formData.moveType} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="">Selecteer type verhuizing</option>
                    <option value="Woning">Woning</option>
                    <option value="Appartement">Appartement</option>
                    <option value="Kantoor">Kantoor</option>
                    <option value="Kleine Verhuizing">Kleine Verhuizing</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="items" className="block text-gray-700 font-medium mb-2">
                    Lijst met Items *
                  </label>
                  <textarea id="items" name="items" value={formData.items} onChange={handleChange} required rows={5} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Please list the main items you need to move..."></textarea>
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="promoCode" className="block text-gray-700 font-medium mb-2">
                    Kortingscode (Optioneel)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="promoCode"
                      name="promoCode"
                      value={formData.promoCode}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${promoApplied ? 'border-green-500 focus:ring-green-500' : 'border-gray-300 focus:ring-primary'}`}
                      placeholder="Bijv. WINTER15"
                    />
                    {promoApplied && (
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-600 font-medium flex items-center">
                        <CheckCircle size={18} className="mr-1" />
                        15% Winterkorting toegepast!
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Geldig t/m 31 januari 2026.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <input type="checkbox" id="agreeTerms" name="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} required className="mt-1 mr-2" />
                <label htmlFor="agreeTerms" className="text-gray-700">
                  Ik ga akkoord met de{' '}
                  <a href="/terms" className="text-primary hover:underline">
                    Algemene Voorwaarden
                  </a>
                </label>
              </div>
              <div className="text-center">
                <button type="submit" className="btn-primary px-10">
                  Ontvang Mijn Gratis Offerte
                </button>
              </div>
            </form>
          </div>}
          <div className="mt-12 p-6 bg-[#F5F9F2] rounded-lg text-center">
            <p className="font-medium">
              Voor direct antwoord kunt u ons bereiken via WhatsApp of telefoon.
            </p>
            <div className="flex justify-center gap-4 mt-4">
              <a href="https://wa.me/+31643573904" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300">
                WhatsApp
              </a>
              <a href="tel:+31657088522" className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300">
                Bel Ons
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>;
};