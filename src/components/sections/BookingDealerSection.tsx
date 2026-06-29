'use client';

import { useState } from 'react';
import BookTestDriveForm from '@/components/forms/BookTestDrive';
import FindDealerForm from '@/components/forms/FindDealer';
import { analytics } from '@/lib/analytics';

export default function BookingDealerSection() {
  const [showTestDrive, setShowTestDrive] = useState(false);
  const [showDealer, setShowDealer] = useState(false);

  const handleTrigger = (type: 'test_drive' | 'dealer') => {
    analytics.ctaClick(type === 'test_drive' ? 'book_test_drive' : 'find_dealer', 'booking_section');
    if (type === 'test_drive') {
      setShowTestDrive(true);
    } else {
      setShowDealer(true);
    }
  };

  return (
    <section className="section-container border-t border-gray-150 pt-16" id="booking-hub">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-primary text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-indigo-500/10 rounded-full blur-[60px] pointer-events-none" />

        {/* Text */}
        <div className="lg:col-span-7 space-y-4 text-left z-10">
          <h2 className="text-2xl sm:text-3xl font-black leading-tight">
            Ready to Experience the Grand Vitara?
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl font-normal leading-relaxed">
            Schedule an official test drive at your nearest authorized NEXA dealership showroom, or query catalog pricing sheets and dealership quotes directly.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="https://www.nexaexperience.com/book-test-drive/grand-vitara"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.ctaClick('book_test_drive', 'booking_section')}
              aria-label="Book a Grand Vitara test drive at a NEXA showroom — official Maruti Suzuki booking"
              className="btn-primary bg-white text-primary hover:bg-gray-100 hover:text-primary 
                         hover:shadow-none py-3 px-8 text-sm inline-flex items-center gap-2"
              id="book-test-drive"
            >
              Book Test Drive
            </a>
            <a
              href="https://www.nexaexperience.com/find-a-nexa-showroom"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.ctaClick('find_dealer', 'booking_section')}
              aria-label="Find nearest NEXA showroom for Grand Vitara test drive and purchase"
              className="btn-secondary text-white border-white/20 hover:bg-white/10 
                         hover:border-white py-3 px-8 text-sm inline-flex items-center gap-2"
              id="find-dealer"
            >
              Find Nearest Dealer
            </a>
          </div>
        </div>

        {/* Details Checklist */}
        <div className="lg:col-span-5 z-10 lg:pl-6 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 space-y-4">
          <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider">Showroom Benefits</h3>
          <ul className="space-y-3 text-xs text-gray-300 font-medium">
            <li className="flex gap-2.5 items-center">
              <span className="text-blue-400 text-base font-bold">✓</span>
              <span>Complimentary doorstep test drive option</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <span className="text-blue-400 text-base font-bold">✓</span>
              <span>On-the-spot old vehicle evaluation (Exchange value)</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <span className="text-blue-400 text-base font-bold">✓</span>
              <span>Customized low-EMI financing quote calculations</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <span className="text-blue-400 text-base font-bold">✓</span>
              <span>Complete color and accessory catalog review</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Forms Modals */}
      {showTestDrive && <BookTestDriveForm onClose={() => setShowTestDrive(false)} />}
      {showDealer && <FindDealerForm onClose={() => setShowDealer(false)} />}
    </section>
  );
}
