import React from 'react';
export const TermsPage = () => {
  return <main className="w-full">
    {/* Hero Section */}
    <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-16">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Algemene Voorwaarden
        </h1>
      </div>
    </section>

    {/* Terms Content */}
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">

          {/* Booking Policy */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Boekingsbeleid</h2>
            <p className="text-gray-700 mb-4">
              Om een verhuizing bij Lamoba Verhuisbedrijf vast te leggen,
              hebben wij een boekingsbevestiging en aanbetaling nodig.
              Het bedrag van de aanbetaling wordt vermeld in uw offerte en
              zal worden verrekend met de eindfactuur.
            </p>
            <p className="text-gray-700">
              Een boeking is bevestigd zodra de aanbetaling is ontvangen en
              u een bevestigingsmail heeft ontvangen. Wij raden aan om minimaal
              4–6 weken van tevoren te boeken, vooral tijdens drukke verhuisperiodes.
            </p>
          </div>

          {/* Payment Policy */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Betalingsbeleid</h2>
            <p className="text-gray-700 mb-4">
              Het resterende bedrag dient te worden voldaan na afronding van de verhuizing.
              Wij accepteren bankoverschrijvingen, creditcards en pinbetalingen.
              Contante betalingen zijn ook mogelijk.
            </p>
            <p className="text-gray-700">
              Voor verhuizingen boven €1000 kunnen wij om een tussentijdse betaling vragen.
              Alle prijzen zijn inclusief BTW tenzij anders vermeld.
            </p>
          </div>

          {/* Cancellation Policy */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Annuleringsbeleid</h2>
            <p className="text-gray-700 mb-4">
              Wij begrijpen dat plannen kunnen veranderen. Ons annuleringsbeleid is als volgt:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
              <li>Annulering meer dan 14 dagen vóór de verhuisdatum: volledige terugbetaling van de aanbetaling</li>
              <li>Annulering 7–14 dagen vóór de verhuisdatum: 50% terugbetaling van de aanbetaling</li>
              <li>Annulering minder dan 7 dagen vóór de verhuisdatum: geen terugbetaling van de aanbetaling</li>
            </ul>
            <p className="text-gray-700">
              Bij extreem weer of omstandigheden buiten onze macht die de verhuizing onveilig maken,
              behouden wij ons het recht voor de verhuisdatum kosteloos te verplaatsen.
            </p>
          </div>

          {/* Liability & Insurance */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Aansprakelijkheid & Verzekering</h2>
            <p className="text-gray-700 mb-4">
              Lamoba Verhuisbedrijf beschikt over een uitgebreide verzekering
              die uw bezittingen tijdens de verhuizing dekt. Onze aansprakelijkheid
              is echter beperkt tot het volgende:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
              <li>Items ingepakt door ons team: volledige dekking</li>
              <li>Items ingepakt door de klant: beperkte aansprakelijkheid, afhankelijk van correcte verpakking</li>
              <li>Bestaande schade: niet gedekt</li>
              <li>Zeer kwetsbare of waardevolle items: vooraf overleg vereist</li>
            </ul>
            <p className="text-gray-700">
              Wij verzoeken u ons vooraf te informeren over items met bijzondere waarde.
            </p>
          </div>

          {/* Excluded Items */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Uitgesloten Items</h2>
            <p className="text-gray-700 mb-4">
              Om veiligheids- en wettelijke redenen vervoeren wij geen:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Gevaarlijke stoffen (brandbaar, explosief, corrosief)</li>
              <li>Illegale goederen</li>
              <li>Bederfelijke voedingsmiddelen</li>
              <li>Planten (tenzij vooraf afgesproken)</li>
              <li>Dieren</li>
            </ul>
          </div>

          {/* Damage Reporting */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Schademeldingen</h2>
            <p className="text-gray-700 mb-4">
              Eventuele schade dient binnen 7 dagen na de verhuizing te worden gemeld.
              Graag ontvangen wij foto’s en een schriftelijke beschrijving van de schade.
            </p>
            <p className="text-gray-700">
              Ons team zal de schade beoordelen en binnen 5 werkdagen reageren
              met een voorstel voor oplossing.
            </p>
          </div>

          {/* Privacy */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Privacybescherming</h2>
            <p className="text-gray-700 mb-4">
              Lamoba Verhuisbedrijf respecteert uw privacy en verwerkt uw gegevens
              volgens de AVG-richtlijnen. Wij verzamelen uitsluitend informatie die nodig is
              voor onze dienstverlening en delen uw gegevens nooit met derden tenzij wettelijk verplicht.
            </p>
            <p className="text-gray-700">
              U kunt op elk moment inzage of verwijdering van uw persoonsgegevens aanvragen.
            </p>
          </div>

          {/* Customer Responsibilities */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Verantwoordelijkheden van de Klant</h2>
            <p className="text-gray-700 mb-4">
              Om de verhuizing soepel te laten verlopen, vragen wij u:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
              <li>Juiste informatie te verstrekken over toegangssituaties</li>
              <li>Zorg te dragen voor beschikbare parkeerruimte voor onze voertuigen</li>
              <li>Aanwezig te zijn of iemand aan te wijzen tijdens de verhuizing</li>
              <li>Benodigde vergunningen te regelen (liftreservering, parkeervergunning, etc.)</li>
              <li>Ons te informeren over kwetsbare of speciale items</li>
            </ul>
            <p className="text-gray-700">
              Het niet naleven hiervan kan leiden tot extra kosten of vertraging.
            </p>
          </div>

          {/* Footer */}
          <div>
            <p className="text-gray-700 italic">
              Deze voorwaarden zijn voor het laatst bijgewerkt op 1 juni 2023.
              Lamoba Verhuisbedrijf behoudt zich het recht voor deze voorwaarden te wijzigen.
              Klanten worden geïnformeerd bij belangrijke updates.
            </p>
          </div>

        </div>
      </div>
    </section>
  </main>;
};
