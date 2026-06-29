'use client';

import { useState, type FormEvent } from 'react';
import { analytics } from '@/lib/analytics';

interface DealerFormData {
  city: string;
  pincode: string;
  name: string;
  phone: string;
}

// Demo dealer data — replace with real dealership database/API
const demoDealer = [
  { id: 1, name: 'NEXA Prem Motors', address: '123 MG Road, Bangalore - 560001', phone: '080-4567-8901', distance: '2.3 km', rating: 4.5 },
  { id: 2, name: 'NEXA Bimal Auto', address: '456 Residency Road, Bangalore - 560025', phone: '080-2345-6789', distance: '5.1 km', rating: 4.3 },
  { id: 3, name: 'NEXA Arena Highway', address: '789 Hosur Road, Bangalore - 560068', phone: '080-6789-0123', distance: '8.7 km', rating: 4.6 },
];

const cities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Chandigarh', 'Kochi', 'Indore', 'Bhopal', 'Nagpur',
];

export default function FindDealerForm({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState<DealerFormData>({
    city: '', pincode: '', name: '', phone: '',
  });
  const [showResults, setShowResults] = useState(false);
  const [showCallback, setShowCallback] = useState(false);
  const [callbackStatus, setCallbackStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setShowResults(true);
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

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 rounded-t-2xl flex items-center justify-between z-10">
          <div>
            <h2 id="dealer-title" className="text-xl font-bold text-gray-900">Find a NEXA Dealer</h2>
            <p className="text-sm text-gray-500">Locate your nearest authorized NEXA showroom</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-700"
            aria-label="Close dialog"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6">
          {/* Search Form */}
          <form onSubmit={handleSearch} className="space-y-4 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fd-city" className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                <select id="fd-city" name="city" required value={formData.city} onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-sm bg-white">
                  <option value="">Select city</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="fd-pincode" className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                <input id="fd-pincode" name="pincode" type="text" value={formData.pincode} onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-sm"
                  placeholder="Enter pincode" pattern="[0-9]{6}" maxLength={6} />
              </div>
            </div>
            <button type="submit" className="w-full btn-primary py-2.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search Dealers
            </button>
          </form>

          {/* Results */}
          {showResults && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                {demoDealer.length} Dealers Found
              </h3>
              
              {demoDealer.map((dealer) => (
                <div key={dealer.id} className="card-flat p-4 hover:border-blue-200 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{dealer.name}</h4>
                      <p className="text-sm text-gray-500 mt-0.5">{dealer.address}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                          {dealer.distance}
                        </span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <span className="text-yellow-500">★</span> {dealer.rating}
                        </span>
                        <a href={`tel:${dealer.phone}`} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                          {dealer.phone}
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowCallback(true)}
                      className="px-3 py-1.5 text-xs font-semibold text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              ))}

              {/* Callback Form */}
              {showCallback && (
                <div className="bg-blue-50 rounded-xl p-4 mt-4 border border-blue-100">
                  {callbackStatus === 'success' ? (
                    <div className="text-center py-2">
                      <p className="text-green-700 font-semibold flex items-center justify-center gap-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        Request submitted! A dealer will call you soon.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleCallback} className="space-y-3">
                      <h4 className="text-sm font-semibold text-gray-900">Request a Callback</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input name="name" type="text" required value={formData.name} onChange={handleChange}
                          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                          placeholder="Your name *" />
                        <input name="phone" type="tel" required value={formData.phone} onChange={handleChange}
                          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                          placeholder="Phone number *" pattern="[0-9+\s]{10,15}" />
                      </div>
                      <button type="submit" disabled={callbackStatus === 'submitting'}
                        className="btn-primary text-sm py-2 w-full disabled:opacity-60">
                        {callbackStatus === 'submitting' ? 'Submitting...' : 'Request Callback'}
                      </button>
                    </form>
                  )}
                </div>
              )}

              <p className="text-xs text-gray-400 text-center mt-4">
                Showing demo dealer data. In production, results are fetched from the NEXA dealership network.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
