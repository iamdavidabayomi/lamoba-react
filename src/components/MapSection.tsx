import React, { lazy } from 'react';
export const MapSection = () => {
  return <section className="py-16 bg-gray-50">
    <div className="container mx-auto px-4 md:px-8">
      <h2 className="text-3xl font-bold mb-8 text-center">Onze Locatie</h2>
      <div className="rounded-xl overflow-hidden shadow-lg h-96">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2447.9381746033864!2d5.380853676094227!3d52.15363406329035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c646a0800f4f87%3A0xa02d24d794c3536e!2sUtrechtseweg%201-A%2C%203811%20NA%20Amersfoort%2C%20Netherlands!5e0!3m2!1sen!2sch!4v1763685812942!5m2!1sen!2sch" width="100%" height="100%" style={{
          border: 0
        }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Lamoba Verhuisbedrijf Location"></iframe>
      </div>
    </div>
  </section>;
};