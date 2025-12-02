import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RatesPage = () => {
  return (
    <main className="w-full">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Duidelijke Prijzen. Eerlijke Service.
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Transparante tarieven zonder verborgen kosten of verrassingen.
          </p>
        </div>
      </section>

      {/* Pricing Tables */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="section-title text-center mb-12">
            Lokale Verhuistarieven
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">

            {/* Van + Driver */}
            <div className="bg-white rounded-xl shadow-custom overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-[#F5F9F2] p-6 text-center">
                <h3 className="font-bold text-xl">Bus + Chauffeur</h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-primary mb-2">€65</p>
                <p className="text-gray-600 mb-6">per uur</p>

                <ul className="text-left space-y-3 mb-6">
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Professionele chauffeur</span></li>
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Schone, goed onderhouden bus</span></li>
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Basis verhuisuitrusting</span></li>
                  <li className="flex items-start opacity-50"><CheckCircle size={18} className="text-gray-400 mr-2 mt-0.5 flex-shrink-0" /><span>Geen tilhulp inbegrepen</span></li>
                </ul>

                <Link to="/quote" className="btn-primary block w-full">
                  Vraag een Offerte Aan
                </Link>
              </div>
            </div>

            {/* Van + Driver + Help */}
            <div className="bg-white rounded-xl shadow-custom overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-[#F5F9F2] p-6 text-center">
                <h3 className="font-bold text-xl">Bus + Chauffeur + Tilhulp</h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-primary mb-2">€85</p>
                <p className="text-gray-600 mb-6">per uur</p>

                <ul className="text-left space-y-3 mb-6">
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Professionele chauffeur</span></li>
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Schone, goed onderhouden bus</span></li>
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Basis verhuisuitrusting</span></li>
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Eén tilhulp inbegrepen</span></li>
                </ul>

                <Link to="/quote" className="btn-primary block w-full">
                  Vraag een Offerte Aan
                </Link>
              </div>
            </div>

            {/* Van + 2 Movers */}
            <div className="bg-white rounded-xl shadow-custom overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-[#F5F9F2] p-6 text-center">
                <h3 className="font-bold text-xl">Bus + Chauffeur + 2 Verhuizers</h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-primary mb-2">€130</p>
                <p className="text-gray-600 mb-6">per uur</p>

                <ul className="text-left space-y-3 mb-6">
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Professionele chauffeur</span></li>
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Schone, goed onderhouden bus</span></li>
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Volledige verhuisuitrusting</span></li>
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Twee professionele verhuizers</span></li>
                </ul>

                <Link to="/quote" className="btn-primary block w-full">
                  Vraag een Offerte Aan
                </Link>
              </div>
            </div>

            {/* Complete Home Move */}
            <div className="bg-white rounded-xl shadow-custom overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-[#F5F9F2] p-6 text-center">
                <h3 className="font-bold text-xl">Complete Woningverhuizing</h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-primary mb-2">Vanaf €900</p>
                <p className="text-gray-600 mb-6">volledige service</p>

                <ul className="text-left space-y-3 mb-6">
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Volledig verhuisteam</span></li>
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Inpakservice inbegrepen</span></li>
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Alle materialen inbegrepen</span></li>
                  <li className="flex items-start"><CheckCircle size={18} className="text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Montage en demontage van meubels</span></li>
                </ul>

                <Link to="/quote" className="btn-primary block w-full">
                  Vraag een Offerte Aan
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Optional Add-Ons */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="section-title text-center mb-12">Optionele Extra's</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-3">Inpakken & Uitpakken</h3>
              <p className="text-gray-700">Professionele inpakservice met materialen van hoge kwaliteit.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-3">Montage van Meubels</h3>
              <p className="text-gray-700">Demonteren en opnieuw monteren van meubels.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-3">Extra Verhuizers</h3>
              <p className="text-gray-700">Extra professionele verhuizers voor grotere verhuizingen.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-xl mb-3">Extra Materialen</h3>
              <p className="text-gray-700">Extra dekens, folie en beschermhoezen.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing Disclaimer */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto bg-[#F5F9F2] p-8 rounded-xl shadow-sm">
            <h3 className="font-bold text-xl mb-4">Prijsdisclaimer</h3>
            <p className="text-gray-700 mb-0">
              Prijzen zijn afhankelijk van afstand, verdieping(en), parkeertoegang, speciale items
              en het totale volume. U ontvangt altijd een duidelijke offerte voordat de verhuizing begint.
            </p>
          </div>

          <div className="text-center mt-12">
            <Link to="/quote" className="btn-primary">
              Vraag een Persoonlijke Offerte Aan
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};
