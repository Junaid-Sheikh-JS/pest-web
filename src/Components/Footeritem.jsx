import React from 'react';
import Footer from './Footer';

function FooterItems() {
  const pestLibraryItems = ['Ants', 'Cockroaches', 'Bed Bugs', 'Rodents', 'Wildlife', 'Spiders', 'View All'];
  const residentialItems = ['Services', 'Advice'];
  const commercialItems = ['Services', 'Consultation'];
  const aboutUsItems = ['Our Story', 'Careers', 'Contact'];

  return (
    <div>
      <Footer
        pestLibraryItems={pestLibraryItems}
        residentialItems={residentialItems}
        commercialItems={commercialItems}
        aboutUsItems={aboutUsItems}
      />
    </div>
  );
}

export default FooterItems;
