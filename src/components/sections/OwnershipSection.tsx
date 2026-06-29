import { ownershipData } from '@/data/ownership';

export default function OwnershipSection() {
  return (
    <section className="section-container" id="ownership">
      <div className="text-center md:text-left mb-10">
        <h2 className="section-title">Ownership & Maintenance Experience</h2>
        <p className="section-subtitle">
          Estimated service bills, schedule milestones, warranty packages, and roadside assistance info for the Grand Vitara.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Warranty Coverage */}
        <div className="card p-6 space-y-4">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-xl">🛡️</div>
          <h3 className="font-extrabold text-gray-900 text-base">Warranty & Cover</h3>
          <ul className="space-y-2 text-xs text-gray-650 leading-relaxed font-medium">
            <li><strong className="text-gray-800">Standard Warranty:</strong> 2 Years / 40,000 km</li>
            <li><strong className="text-gray-800">Strong Hybrid Battery:</strong> 8 Years / 1,60,000 km</li>
            <li><strong className="text-gray-800">Extended Option:</strong> Up to 6 Years / 1,60,000 km</li>
          </ul>
        </div>

        {/* Maintenance cost summary */}
        <div className="card p-6 space-y-4">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-xl">🔧</div>
          <h3 className="font-extrabold text-gray-900 text-base">Maintenance Estimates</h3>
          <ul className="space-y-2 text-xs text-gray-650 leading-relaxed font-medium">
            <li><strong className="text-gray-800">Service Interval:</strong> 10k km or 12 Months</li>
            <li><strong className="text-gray-800">Avg Paid Service:</strong> ₹3,500 – ₹6,500</li>
            <li><strong className="text-gray-800">5-Year Est Total:</strong> ~₹25,000 – ₹26,000</li>
          </ul>
        </div>

        {/* Roadside assistance */}
        <div className="card p-6 space-y-4">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-xl">📞</div>
          <h3 className="font-extrabold text-gray-900 text-base">Roadside Assistance</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            NEXA offers 24/7 Roadside Assistance support. Call their toll-free number for battery jumpstarts, flat tyre repair, emergency fuel delivery, or towing.
          </p>
          <a
            href={`tel:${ownershipData.rsaNumber.split(' ')[0]}`}
            className="inline-block text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 rounded-lg px-3 py-1.5 hover:bg-blue-100/70"
          >
            Call RSA: {ownershipData.rsaNumber.split(' ')[0]}
          </a>
        </div>

      </div>

      {/* Service Schedule Table */}
      <div className="card overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="text-base font-extrabold text-gray-900">Recommended Service & Maintenance Schedule</h3>
          <p className="text-xs text-gray-500 mt-1">Official interval guide for the 1.5L Petrol / Intelligent Hybrid variants.</p>
        </div>
        
        <table className="spec-table border-none">
          <thead>
            <tr>
              <th>Service Period</th>
              <th>Mileage Indicator</th>
              <th>Type</th>
              <th>Avg Labour Charge</th>
              <th>Action details</th>
            </tr>
          </thead>
          <tbody>
            {ownershipData.maintenanceSchedule.map((item) => (
              <tr key={item.serviceNo}>
                <td className="font-bold text-gray-900">{item.serviceNo}</td>
                <td className="text-xs font-semibold text-gray-700">{item.kms} ({item.months} months)</td>
                <td>
                  <span className={`badge ${item.type === 'Free' ? 'badge-cng' : 'bg-gray-100 text-gray-600'}`}>
                    {item.type}
                  </span>
                </td>
                <td className="font-extrabold text-gray-900 text-xs text-right md:text-left">
                  {item.cost === 0 ? '₹0 (Labour Free)' : `~₹${item.cost}`}
                </td>
                <td className="text-xs text-gray-500">{item.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
