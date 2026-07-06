'use client';

import { useState, type FormEvent } from 'react';
import { analytics } from '@/lib/analytics';

interface Dealer {
  id: number;
  name: string;
  address: string;
  phone: string;
  distance: string;
  rating: number;
}

interface DealerFormData {
  city: string;
  pincode: string;
  name: string;
  phone: string;
}

// Dealership database for all cities
const cityDealers: Record<string, Dealer[]> = {
  Mumbai: [
    { id: 101, name: 'NEXA Sai Service', address: 'Senapati Bapat Marg, Lower Parel, Mumbai - 400013', phone: '022-4910-1000', distance: '1.8 km', rating: 4.6 },
    { id: 102, name: 'NEXA Auto Vista', address: 'New Link Road, Malad West, Mumbai - 400064', phone: '022-6820-2000', distance: '4.2 km', rating: 4.4 },
    { id: 103, name: 'NEXA Spectra Motors', address: 'SV Road, Borivali West, Mumbai - 400092', phone: '022-2890-3000', distance: '7.5 km', rating: 4.5 }
  ],
  Delhi: [
    { id: 201, name: 'NEXA Competent Motors', address: 'F-Block, Connaught Place, New Delhi - 110001', phone: '011-4530-1100', distance: '2.5 km', rating: 4.7 },
    { id: 202, name: 'NEXA Magic Auto', address: 'Sector 6, Dwarka, New Delhi - 110075', phone: '011-2803-2200', distance: '6.1 km', rating: 4.3 },
    { id: 203, name: 'NEXA TR Sawhney', address: 'Okhla Phase 3, Okhla Industrial Area, New Delhi - 110020', phone: '011-6630-3300', distance: '9.3 km', rating: 4.5 }
  ],
  Bangalore: [
    { id: 301, name: 'NEXA Prem Motors', address: '123 MG Road, Bangalore - 560001', phone: '080-4567-8901', distance: '2.3 km', rating: 4.5 },
    { id: 302, name: 'NEXA Bimal Auto', address: '456 Residency Road, Bangalore - 560025', phone: '080-2345-6789', distance: '5.1 km', rating: 4.3 },
    { id: 303, name: 'NEXA Kalyani Motors', address: '789 Kanakapura Road, Bangalore - 560078', phone: '080-6789-0123', distance: '8.7 km', rating: 4.6 }
  ],
  Hyderabad: [
    { id: 401, name: 'NEXA Saboo RKS', address: 'Raj Bhavan Road, Somajiguda, Hyderabad - 500082', phone: '040-6625-1111', distance: '1.9 km', rating: 4.6 },
    { id: 402, name: 'NEXA Varun Motors', address: 'Begumpet Road, Begumpet, Hyderabad - 500016', phone: '040-2776-2222', distance: '3.8 km', rating: 4.4 },
    { id: 403, name: 'NEXA Gem Motors', address: 'Kondapur Main Road, Kondapur, Hyderabad - 500084', phone: '040-4852-3333', distance: '7.1 km', rating: 4.5 }
  ],
  Chennai: [
    { id: 501, name: 'NEXA Khivraj', address: '627 Anna Salai, Mount Road, Chennai - 600006', phone: '044-4224-5555', distance: '3.0 km', rating: 4.4 },
    { id: 502, name: 'NEXA Popular Vehicles', address: 'Nungambakkam High Road, Chennai - 600034', phone: '044-2827-6666', distance: '5.4 km', rating: 4.5 },
    { id: 503, name: 'NEXA DSC Motors', address: 'OMR Road, Sholinganallur, Chennai - 600119', phone: '044-6680-7777', distance: '11.2 km', rating: 4.6 }
  ],
  Kolkata: [
    { id: 601, name: 'NEXA Premier Car', address: 'EM Bypass, Ruby Crossing, Kolkata - 700107', phone: '033-6621-8888', distance: '2.8 km', rating: 4.5 },
    { id: 602, name: 'NEXA One Auto', address: 'Sector 5, Salt Lake, Kolkata - 700091', phone: '033-2357-9999', distance: '5.6 km', rating: 4.3 },
    { id: 603, name: 'NEXA Autorelation', address: 'Ashutosh Mukherjee Road, Alipore, Kolkata - 700025', phone: '033-4012-0000', distance: '8.1 km', rating: 4.6 }
  ],
  Pune: [
    { id: 701, name: 'NEXA Chowgule Industries', address: 'Senapati Bapat Road, Shivajinagar, Pune - 411016', phone: '020-6640-1111', distance: '2.0 km', rating: 4.6 },
    { id: 702, name: 'NEXA My Car', address: 'Wakad Highway, Wakad, Pune - 411057', phone: '020-6710-2222', distance: '6.5 km', rating: 4.4 },
    { id: 703, name: 'NEXA Sehgal Autoriders', address: 'Koregaon Park Road, Koregaon Park, Pune - 411001', phone: '020-2615-3333', distance: '7.9 km', rating: 4.5 }
  ],
  Ahmedabad: [
    { id: 801, name: 'NEXA Kataria Motor', address: 'SG Highway, Makarba, Ahmedabad - 380510', phone: '079-6190-4444', distance: '3.2 km', rating: 4.6 },
    { id: 802, name: 'NEXA Kiran Motors', address: 'CG Road, Navrangpura, Ahmedabad - 380009', phone: '079-2642-5555', distance: '4.8 km', rating: 4.3 },
    { id: 803, name: 'NEXA Cargo Motors', address: 'Ashram Road, Ahmedabad - 380009', phone: '079-4020-6666', distance: '6.9 km', rating: 4.5 }
  ],
  Jaipur: [
    { id: 901, name: 'NEXA Auric Motors', address: 'JLN Marg, Malviya Nagar, Jaipur - 302017', phone: '0141-4100-777', distance: '2.7 km', rating: 4.7 },
    { id: 902, name: 'NEXA Autoworld', address: 'Tonk Road, Jaipur - 302018', phone: '0141-6625-888', distance: '4.9 km', rating: 4.4 },
    { id: 903, name: 'NEXA KP Automotive', address: 'Ajmer Road, Jaipur - 302006', phone: '0141-2350-999', distance: '8.3 km', rating: 4.5 }
  ],
  Lucknow: [
    { id: 1001, name: 'NEXA One Awadh', address: 'One Awadh Center Mall, Gomti Nagar, Lucknow - 226010', phone: '0522-6710-111', distance: '2.1 km', rating: 4.6 },
    { id: 1002, name: 'NEXA Speedway', address: 'MG Marg, Hazratganj, Lucknow - 226001', phone: '0522-4099-222', distance: '4.0 km', rating: 4.5 },
    { id: 1003, name: 'NEXA Standard Motors', address: 'Kanpur Road, Alambagh, Lucknow - 226005', phone: '0522-2435-333', distance: '7.8 km', rating: 4.3 }
  ],
  Chandigarh: [
    { id: 1101, name: 'NEXA Modern Auto', address: 'Industrial Area Phase 1, Chandigarh - 160002', phone: '0172-5012-100', distance: '1.5 km', rating: 4.5 },
    { id: 1102, name: 'NEXA Berkeley', address: 'Plot No. 24, Sector 9, Chandigarh - 160009', phone: '0172-2740-200', distance: '3.4 km', rating: 4.6 },
    { id: 1103, name: 'NEXA Autopace', address: 'Industrial Area Phase 2, Chandigarh - 160002', phone: '0172-4370-300', distance: '5.2 km', rating: 4.4 }
  ],
  Kochi: [
    { id: 1201, name: 'NEXA Popular Vehicles', address: 'NH Bypass, Edappally, Kochi - 682024', phone: '0484-2342-444', distance: '2.6 km', rating: 4.6 },
    { id: 1202, name: 'NEXA Indus Motor', address: 'Vyttila Junction, Kochi - 682019', phone: '0484-4115-555', distance: '4.7 km', rating: 4.5 },
    { id: 1203, name: 'NEXA EVM Motors', address: 'HMT Junction, Kalamassery, Kochi - 683104', phone: '0484-6690-666', distance: '8.0 km', rating: 4.4 }
  ],
  Indore: [
    { id: 1301, name: 'NEXA Kasliwal', address: 'AB Road, Near LIG Square, Indore - 452001', phone: '0731-4200-100', distance: '2.1 km', rating: 4.5 },
    { id: 1302, name: 'NEXA Patel Motors', address: 'Vijay Nagar Main Road, Indore - 452010', phone: '0731-6780-200', distance: '4.5 km', rating: 4.4 },
    { id: 1303, name: 'NEXA Ocean Motors', address: 'Dewas Naka, Indore - 452010', phone: '0731-4090-300', distance: '7.6 km', rating: 4.5 }
  ],
  Bhopal: [
    { id: 1401, name: 'NEXA My Car', address: 'Hoshangabad Road, Bhopal - 462026', phone: '0755-6767-100', distance: '3.1 km', rating: 4.6 },
    { id: 1402, name: 'NEXA Ranjeet Motors', address: 'AB Road, Arera Colony, Bhopal - 462516', phone: '0755-4080-200', distance: '4.8 km', rating: 4.3 },
    { id: 1403, name: 'NEXA Speedy Wheels', address: 'Hamidia Road, Bhopal - 462001', phone: '0755-2740-300', distance: '6.4 km', rating: 4.5 }
  ],
  Nagpur: [
    { id: 1501, name: 'NEXA Seva Automotive', address: 'Amravati Road, Waddhamna, Nagpur - 440023', phone: '0712-2533-555', distance: '4.0 km', rating: 4.6 },
    { id: 1502, name: 'NEXA Aditya Motors', address: 'Kingsway Road, Sadar, Nagpur - 440001', phone: '0712-6695-666', distance: '5.2 km', rating: 4.5 },
    { id: 1503, name: 'NEXA Jaika Motors', address: 'Civil Lines, Nagpur - 440001', phone: '0712-4260-777', distance: '6.8 km', rating: 4.4 }
  ]
};

const cities = Object.keys(cityDealers).sort();

export default function FindDealerForm({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState<DealerFormData>({
    city: '', pincode: '', name: '', phone: '',
  });
  const [showResults, setShowResults] = useState(false);
  const [dealersList, setDealersList] = useState<Dealer[]>([]);
  const [showCallback, setShowCallback] = useState(false);
  const [callbackStatus, setCallbackStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (formData.city && cityDealers[formData.city]) {
      setDealersList(cityDealers[formData.city]);
      setShowResults(true);
    }
    analytics.ctaClick('find_dealer', 'form_search');
  };

  const handleCallback = async (e: FormEvent) => {
    e.preventDefault();
    setCallbackStatus('submitting');
    try {
      await new Promise(resolve => setTimeout(resolve, 1200));
      console.log('[Dealer Callback Lead]', formData);
      setCallbackStatus('success');
      analytics.formSubmit('find_dealer', true);
    } catch {
      analytics.formSubmit('find_dealer', false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="dealer-title">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto animate-scale-in animate-duration-200">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-150 px-6 py-4 rounded-t-2xl flex items-center justify-between z-10">
          <div>
            <h2 id="dealer-title" className="text-xl font-bold text-gray-900">Find a NEXA Dealer</h2>
            <p className="text-sm text-gray-500">Locate your nearest authorized NEXA showroom</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-700"
            aria-label="Close dialog"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6">
          {/* Search Form */}
          <form onSubmit={handleSearch} className="space-y-4 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fd-city" className="block text-sm font-medium text-gray-750 mb-1">City *</label>
                <select id="fd-city" name="city" required value={formData.city} onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-gray-250 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-colors text-sm bg-white font-bold text-gray-800 cursor-pointer">
                  <option value="">Select city</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="fd-pincode" className="block text-sm font-medium text-gray-755 mb-1">Pincode</label>
                <input id="fd-pincode" name="pincode" type="text" value={formData.pincode} onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-gray-250 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-colors text-sm text-gray-800 placeholder-gray-400 font-semibold"
                  placeholder="Enter pincode" pattern="[0-9]{6}" maxLength={6} />
              </div>
            </div>
            <button type="submit" className="w-full btn-primary py-2.5 flex items-center justify-center gap-2 cursor-pointer font-bold">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search Dealers
            </button>
          </form>

          {/* Results */}
          {showResults && (
            <div className="space-y-4 animate-fade-in animate-duration-300">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                {dealersList.length} Dealers Found in {formData.city}
              </h3>
              
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {dealersList.map((dealer) => (
                  <div key={dealer.id} className="card-flat p-4 hover:border-blue-200 transition-colors border border-gray-150 rounded-xl bg-gray-50/50">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 text-sm sm:text-base">{dealer.name}</h4>
                        <p className="text-xs sm:text-sm text-gray-500 mt-1">{dealer.address}</p>
                        <div className="flex items-center gap-3 mt-2.5">
                          <span className="text-[10px] sm:text-xs text-gray-400 flex items-center gap-1 font-semibold">
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            {dealer.distance}
                          </span>
                          <span className="text-[10px] sm:text-xs text-gray-400 flex items-center gap-1 font-semibold">
                            <span className="text-yellow-500">★</span> {dealer.rating}
                          </span>
                          <a href={`tel:${dealer.phone}`} className="text-[10px] sm:text-xs text-blue-600 hover:underline flex items-center gap-1 font-semibold">
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            {dealer.phone}
                          </a>
                        </div>
                      </div>
                      <button
                        onClick={() => setShowCallback(true)}
                        className="px-3 py-1.5 text-xs font-bold text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Get Quote
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Callback Form */}
              {showCallback && (
                <div className="bg-blue-50/50 rounded-xl p-4 mt-4 border border-blue-100">
                  {callbackStatus === 'success' ? (
                    <div className="text-center py-2 animate-fade-in">
                      <p className="text-green-700 font-semibold flex items-center justify-center gap-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        Request submitted! A dealer will call you soon.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleCallback} className="space-y-3">
                      <h4 className="text-sm font-semibold text-gray-900">Request a Callback</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input name="name" type="text" required value={formData.name} onChange={handleChange}
                          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none placeholder-gray-400 font-semibold text-gray-800 bg-white"
                          placeholder="Your name *" />
                        <input name="phone" type="tel" required value={formData.phone} onChange={handleChange}
                          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none placeholder-gray-400 font-semibold text-gray-800 bg-white"
                          placeholder="Phone number *" pattern="[0-9+\s]{10,15}" />
                      </div>
                      <button type="submit" disabled={callbackStatus === 'submitting'}
                        className="btn-primary text-sm py-2 w-full disabled:opacity-60 cursor-pointer font-bold">
                        {callbackStatus === 'submitting' ? 'Submitting...' : 'Request Callback'}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
