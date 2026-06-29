'use client';

import { useState, type FormEvent } from 'react';
import { analytics } from '@/lib/analytics';

interface TestDriveFormData {
  name: string;
  phone: string;
  email: string;
  city: string;
  variant: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

const variants = [
  'Sigma MT',
  'Delta MT',
  'Delta AT',
  'Delta CNG',
  'Zeta MT',
  'Zeta AT',
  'Zeta CNG',
  'Alpha MT',
  'Alpha AT',
  'Alpha MT AWD',
  'Delta+ e-CVT',
  'Zeta+ e-CVT',
  'Alpha+ e-CVT',
  'Alpha+ (O) e-CVT',
];

const cities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Chandigarh', 'Kochi', 'Indore', 'Bhopal', 'Nagpur',
];

const timeSlots = [
  '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM',
  '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
];

export default function BookTestDriveForm({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState<TestDriveFormData>({
    name: '', phone: '', email: '', city: '',
    variant: '', preferredDate: '', preferredTime: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call (replace with real CRM/lead management endpoint)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      // In production: POST to /api/test-drive or CRM webhook
      console.log('[TestDrive Lead]', formData);
      setStatus('success');
      analytics.formSubmit('test_drive', true);
    } catch {
      setStatus('error');
      analytics.formSubmit('test_drive', false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="test-drive-title">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 rounded-t-2xl flex items-center justify-between z-10">
          <div>
            <h2 id="test-drive-title" className="text-xl font-bold text-gray-900">Book a Test Drive</h2>
            <p className="text-sm text-gray-500">Experience the Grand Vitara firsthand</p>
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

        {status === 'success' ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Test Drive Booked!</h3>
            <p className="text-gray-600 mb-6">Our team will contact you shortly to confirm your appointment at the nearest NEXA showroom.</p>
            <button onClick={onClose} className="btn-primary">Done</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="td-name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input id="td-name" name="name" type="text" required value={formData.name} onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-sm"
                  placeholder="Your full name" />
              </div>
              <div>
                <label htmlFor="td-phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input id="td-phone" name="phone" type="tel" required value={formData.phone} onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-sm"
                  placeholder="+91 XXXXX XXXXX" pattern="[0-9+\s]{10,15}" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="td-email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input id="td-email" name="email" type="email" value={formData.email} onChange={handleChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-sm"
                placeholder="your@email.com" />
            </div>

            {/* City & Variant */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="td-city" className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                <select id="td-city" name="city" required value={formData.city} onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-sm bg-white">
                  <option value="">Select your city</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="td-variant" className="block text-sm font-medium text-gray-700 mb-1">Preferred Variant</label>
                <select id="td-variant" name="variant" value={formData.variant} onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-sm bg-white">
                  <option value="">Any variant</option>
                  {variants.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="td-date" className="block text-sm font-medium text-gray-700 mb-1">Preferred Date *</label>
                <input id="td-date" name="preferredDate" type="date" required value={formData.preferredDate} onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-sm" />
              </div>
              <div>
                <label htmlFor="td-time" className="block text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
                <select id="td-time" name="preferredTime" value={formData.preferredTime} onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-sm bg-white">
                  <option value="">Any time</option>
                  {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="td-message" className="block text-sm font-medium text-gray-700 mb-1">Additional Message</label>
              <textarea id="td-message" name="message" rows={2} value={formData.message} onChange={handleChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-sm resize-none"
                placeholder="Any special requirements..." />
            </div>

            {status === 'error' && (
              <p className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">Something went wrong. Please try again or call 1800-102-6392.</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full btn-primary py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                  Booking...
                </span>
              ) : 'Book Test Drive'}
            </button>

            <p className="text-xs text-gray-400 text-center">
              By submitting, you agree to be contacted by a NEXA dealership representative.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
