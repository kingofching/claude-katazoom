'use client'

import React, { useState } from 'react';
import { Car, Truck, Package, ChevronRight, Check } from 'lucide-react';

const VEHICLE_DATA = {
  makes: [
    'Acura', 'Alfa Romeo', 'Aston Martin', 'Audi', 'Bentley', 'BMW', 'Buick', 'Cadillac', 
    'Chevrolet', 'Chrysler', 'Dodge', 'Ferrari', 'Fiat', 'Ford', 'Genesis', 'GMC', 
    'Honda', 'Hyundai', 'Infiniti', 'Jaguar', 'Jeep', 'Kia', 'Lamborghini', 'Land Rover', 
    'Lexus', 'Lincoln', 'Maserati', 'Mazda', 'McLaren', 'Mercedes-Benz', 'Mini', 'Mitsubishi', 
    'Nissan', 'Porsche', 'Ram', 'Rolls-Royce', 'Subaru', 'Tesla', 'Toyota', 'Volkswagen', 'Volvo'
  ],
  models: {
    'Acura': ['ILX', 'Integra', 'MDX', 'RDX', 'TLX', 'ZDX'],
    'Audi': ['A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'Q3', 'Q5', 'Q7', 'Q8', 'e-tron', 'R8', 'RS5', 'RS7', 'S4', 'S5'],
    'BMW': ['2 Series', '3 Series', '4 Series', '5 Series', '7 Series', 'X1', 'X3', 'X5', 'X7', 'i4', 'iX', 'M3', 'M4', 'M5', 'Z4'],
    'Buick': ['Enclave', 'Encore', 'Encore GX', 'Envision'],
    'Cadillac': ['CT4', 'CT5', 'Escalade', 'XT4', 'XT5', 'XT6', 'Lyriq'],
    'Chevrolet': ['Blazer', 'Camaro', 'Colorado', 'Corvette', 'Equinox', 'Malibu', 'Silverado 1500', 'Silverado 2500HD', 'Silverado 3500HD', 'Suburban', 'Tahoe', 'Trailblazer', 'Traverse', 'Trax'],
    'Chrysler': ['300', 'Pacifica'],
    'Dodge': ['Challenger', 'Charger', 'Durango', 'Hornet'],
    'Ford': ['Bronco', 'Bronco Sport', 'Edge', 'Escape', 'Expedition', 'Explorer', 'F-150', 'F-250', 'F-350', 'Maverick', 'Mustang', 'Mustang Mach-E', 'Ranger', 'Super Duty'],
    'Genesis': ['G70', 'G80', 'G90', 'GV60', 'GV70', 'GV80'],
    'GMC': ['Acadia', 'Canyon', 'Sierra 1500', 'Sierra 2500HD', 'Sierra 3500HD', 'Terrain', 'Yukon', 'Yukon XL'],
    'Honda': ['Accord', 'Civic', 'CR-V', 'HR-V', 'Odyssey', 'Passport', 'Pilot', 'Ridgeline'],
    'Hyundai': ['Elantra', 'Ioniq 5', 'Ioniq 6', 'Kona', 'Palisade', 'Santa Fe', 'Sonata', 'Tucson', 'Venue'],
    'Infiniti': ['Q50', 'Q60', 'QX50', 'QX55', 'QX60', 'QX80'],
    'Jeep': ['Cherokee', 'Compass', 'Gladiator', 'Grand Cherokee', 'Grand Wagoneer', 'Renegade', 'Wagoneer', 'Wrangler'],
    'Kia': ['Carnival', 'EV6', 'Forte', 'K5', 'Niro', 'Seltos', 'Sorento', 'Sportage', 'Soul', 'Stinger', 'Telluride'],
    'Lexus': ['ES', 'GX', 'IS', 'LC', 'LS', 'LX', 'NX', 'RC', 'RX', 'RZ', 'TX', 'UX'],
    'Lincoln': ['Aviator', 'Corsair', 'Nautilus', 'Navigator'],
    'Mazda': ['CX-5', 'CX-50', 'CX-9', 'CX-90', 'Mazda3', 'Mazda6', 'MX-5 Miata'],
    'Mercedes-Benz': ['A-Class', 'C-Class', 'E-Class', 'S-Class', 'CLA', 'CLS', 'EQB', 'EQE', 'EQS', 'GLA', 'GLB', 'GLC', 'GLE', 'GLS', 'G-Class'],
    'Mini': ['Clubman', 'Convertible', 'Cooper', 'Countryman', 'Hardtop'],
    'Mitsubishi': ['Eclipse Cross', 'Mirage', 'Outlander', 'Outlander Sport'],
    'Nissan': ['Altima', 'Armada', 'Ariya', 'Frontier', 'Kicks', 'Leaf', 'Maxima', 'Murano', 'Pathfinder', 'Rogue', 'Sentra', 'Titan', 'Versa', 'Z'],
    'Porsche': ['718', '911', 'Cayenne', 'Macan', 'Panamera', 'Taycan'],
    'Ram': ['1500', '2500', '3500', 'ProMaster'],
    'Subaru': ['Ascent', 'BRZ', 'Crosstrek', 'Forester', 'Impreza', 'Legacy', 'Outback', 'Solterra', 'WRX'],
    'Tesla': ['Model 3', 'Model S', 'Model X', 'Model Y'],
    'Toyota': ['4Runner', 'Camry', 'Corolla', 'Crown', 'GR86', 'GR Supra', 'Highlander', 'Land Cruiser', 'Prius', 'RAV4', 'Sequoia', 'Sienna', 'Tacoma', 'Tundra', 'Venza'],
    'Volkswagen': ['Arteon', 'Atlas', 'Golf', 'ID.4', 'Jetta', 'Passat', 'Taos', 'Tiguan'],
    'Volvo': ['C40', 'S60', 'S90', 'V60', 'V90', 'XC40', 'XC60', 'XC90']
  }
};

function VehicleDetailsStep({ formData, updateField }) {
  const [years] = useState(() => {
    const currentYear = new Date().getFullYear();
    const yearList = [];
    for (let year = currentYear + 1; year >= 1990; year--) {
      yearList.push(year);
    }
    return yearList;
  });

  const makes = VEHICLE_DATA.makes;
  const models = formData.vehicleMake ? (VEHICLE_DATA.models[formData.vehicleMake] || []) : [];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Vehicle Details</h2>
        <p className="text-gray-600">Tell us about your vehicle</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
        <select
          value={formData.vehicleYear}
          onChange={(e) => {
            updateField('vehicleYear', e.target.value);
            updateField('vehicleMake', '');
            updateField('vehicleModel', '');
          }}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none bg-white"
          style={{ outline: 'none' }}
          onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px #91d20b'}
          onBlur={(e) => e.target.style.boxShadow = 'none'}
        >
          <option value="">Select Year</option>
          {years.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      {formData.vehicleYear && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Make</label>
          <select
            value={formData.vehicleMake}
            onChange={(e) => {
              updateField('vehicleMake', e.target.value);
              updateField('vehicleModel', '');
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none bg-white"
            style={{ outline: 'none' }}
            onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px #91d20b'}
            onBlur={(e) => e.target.style.boxShadow = 'none'}
          >
            <option value="">Select Make</option>
            {makes.map(make => (
              <option key={make} value={make}>{make}</option>
            ))}
          </select>
        </div>
      )}

      {formData.vehicleMake && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Model</label>
          <select
            value={formData.vehicleModel}
            onChange={(e) => updateField('vehicleModel', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none bg-white"
            style={{ outline: 'none' }}
            onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px #91d20b'}
            onBlur={(e) => e.target.style.boxShadow = 'none'}
          >
            <option value="">Select Model</option>
            {models.map((model, idx) => (
              <option key={idx} value={model}>{model}</option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

export default function VehicleWrapQuote() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    vehicleType: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    zipCode: '',
    wrapCoverage: '',
    vehicleYear: '',
    vehicleMake: '',
    vehicleModel: ''
  });

  const vehicleTypes = [
    { id: 'car', name: 'Car/Sedan', icon: Car, description: 'Standard passenger vehicle' },
    { id: 'suv', name: 'SUV/Truck', icon: Truck, description: 'Larger vehicles' },
    { id: 'van', name: 'Van/Commercial', icon: Package, description: 'Commercial vehicles' }
  ];

  const wrapOptions = [
    { id: 'quarter', name: '1/4 Wrap', price: 799, description: 'Partial coverage - hood, roof, or trunk', coverage: 25 },
    { id: 'half', name: '1/2 Wrap', price: 1499, description: 'Half vehicle coverage', coverage: 50 },
    { id: 'full', name: 'Full Wrap', price: 2999, description: 'Complete vehicle coverage', coverage: 100 }
  ];

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const isStepValid = () => {
    switch(step) {
      case 1: return formData.vehicleType !== '';
      case 2: return formData.firstName && formData.lastName && formData.email && formData.phone && formData.zipCode;
      case 3: return formData.vehicleYear && formData.vehicleMake && formData.vehicleModel;
      case 4: return formData.wrapCoverage !== '';
      default: return false;
    }
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    setStep(5);
  };

  const getQuotePrice = () => {
    const basePrice = wrapOptions.find(opt => opt.id === formData.wrapCoverage)?.price || 0;
    const multiplier = formData.vehicleType === 'van' ? 1.3 : formData.vehicleType === 'suv' ? 1.2 : 1;
    return Math.round(basePrice * multiplier);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(to bottom right, #12397c, #0a2456, #12397c)' }}>
      <div className="w-full max-w-2xl">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                  step > s ? 'text-white' : step === s ? 'text-black' : 'text-black'
                }`} style={
                  step > s 
                    ? { backgroundColor: '#12397c' } 
                    : step === s 
                      ? { backgroundColor: '#91d20b' } 
                      : { backgroundColor: '#91d20b', opacity: 0.5 }
                }>
                  {step > s ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 4 && <div className={`flex-1 h-1 mx-2 transition-all`} style={
                  step > s 
                    ? { backgroundColor: '#12397c' } 
                    : { backgroundColor: 'rgba(145, 210, 11, 0.3)' }
                } />}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Get Your Vehicle Wrap Quote</h1>
                <p className="text-gray-600">What type of vehicle are you wrapping?</p>
              </div>
              
              <div className="grid gap-4">
                {vehicleTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => updateField('vehicleType', type.id)}
                      className={`p-6 rounded-xl border-2 transition-all text-left hover:shadow-lg border-gray-200 hover:border-gray-300`}
                      style={formData.vehicleType === type.id ? { borderColor: '#91d20b', backgroundColor: 'rgba(145, 210, 11, 0.1)' } : {}}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${
                          formData.vehicleType === type.id ? 'text-white' : 'bg-gray-100 text-gray-600'
                        }`} style={formData.vehicleType === type.id ? { backgroundColor: '#12397c' } : {}}>
                          <Icon className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-900">{type.name}</h3>
                          <p className="text-gray-600 text-sm">{type.description}</p>
                        </div>
                        {formData.vehicleType === type.id && (
                          <Check className="w-6 h-6" style={{ color: '#91d20b' }} />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Contact Information</h2>
                <p className="text-gray-600">Let's get to know you</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => updateField('firstName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                    style={{ outline: 'none' }}
                    onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px #91d20b'}
                    onBlur={(e) => e.target.style.boxShadow = 'none'}
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => updateField('lastName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                    style={{ outline: 'none' }}
                    onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px #91d20b'}
                    onBlur={(e) => e.target.style.boxShadow = 'none'}
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                  style={{ outline: 'none' }}
                  onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px #91d20b'}
                  onBlur={(e) => e.target.style.boxShadow = 'none'}
                  placeholder="john.doe@example.com"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                    style={{ outline: 'none' }}
                    onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px #91d20b'}
                    onBlur={(e) => e.target.style.boxShadow = 'none'}
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Zip Code</label>
                  <input
                    type="text"
                    value={formData.zipCode}
                    onChange={(e) => updateField('zipCode', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                    style={{ outline: 'none' }}
                    onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px #91d20b'}
                    onBlur={(e) => e.target.style.boxShadow = 'none'}
                    placeholder="12345"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <VehicleDetailsStep 
              formData={formData}
              updateField={updateField}
            />
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Coverage</h2>
                <p className="text-gray-600">Select the wrap coverage you need</p>
              </div>

              <div className="grid gap-6">
                {wrapOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => updateField('wrapCoverage', option.id)}
                    className={`p-6 rounded-xl border-2 transition-all text-left hover:shadow-lg border-gray-200 hover:border-gray-300`}
                    style={formData.wrapCoverage === option.id ? { borderColor: '#91d20b', backgroundColor: 'rgba(145, 210, 11, 0.1)' } : {}}
                  >
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <svg width="120" height="60" viewBox="0 0 120 60" className="rounded-lg">
                          <path
                            d="M10 35 L15 25 L25 20 L40 18 L80 18 L95 20 L105 25 L110 35 L110 45 L105 48 L15 48 L10 45 Z"
                            fill="#e5e7eb"
                            stroke="#9ca3af"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M30 22 L38 20 L75 20 L83 22 L80 30 L35 30 Z"
                            fill="#d1d5db"
                            stroke="#9ca3af"
                            strokeWidth="1"
                          />
                          <circle cx="30" cy="48" r="6" fill="#4b5563" />
                          <circle cx="90" cy="48" r="6" fill="#4b5563" />
                          
                          {option.id === 'quarter' && (
                            <path
                              d="M10 35 L15 25 L25 20 L40 18 L40 35 L10 45 Z"
                              fill="#91d20b"
                              opacity="0.7"
                            />
                          )}
                          {option.id === 'half' && (
                            <>
                              <path
                                d="M10 35 L15 25 L25 20 L40 18 L60 18 L60 48 L15 48 L10 45 Z"
                                fill="#91d20b"
                                opacity="0.7"
                              />
                              <path
                                d="M30 22 L38 20 L60 20 L60 30 L35 30 Z"
                                fill="#91d20b"
                                opacity="0.7"
                              />
                            </>
                          )}
                          {option.id === 'full' && (
                            <>
                              <path
                                d="M10 35 L15 25 L25 20 L40 18 L80 18 L95 20 L105 25 L110 35 L110 45 L105 48 L15 48 L10 45 Z"
                                fill="#91d20b"
                                opacity="0.7"
                              />
                              <path
                                d="M30 22 L38 20 L75 20 L83 22 L80 30 L35 30 Z"
                                fill="#91d20b"
                                opacity="0.7"
                              />
                            </>
                          )}
                        </svg>
                        <div className="text-center mt-2">
                          <span className="text-xs font-semibold px-2 py-1 rounded" style={{ backgroundColor: 'rgba(145, 210, 11, 0.2)', color: '#12397c' }}>
                            {option.coverage}% Coverage
                          </span>
                        </div>
                      </div>

                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">{option.name}</h3>
                        <p className="text-gray-600 text-sm mb-3">{option.description}</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-2xl font-bold" style={{ color: '#12397c' }}>
                              ${option.price}
                            </div>
                            <div className="text-sm text-gray-500">starting at</div>
                          </div>
                          {formData.wrapCoverage === option.id && (
                            <Check className="w-6 h-6" style={{ color: '#91d20b' }} />
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(145, 210, 11, 0.2)' }}>
                  <Check className="w-8 h-8" style={{ color: '#91d20b' }} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Quote is Ready!</h2>
                <p className="text-gray-600">We'll contact you shortly to discuss details</p>
              </div>

              <div className="rounded-xl p-6 border-2" style={{ background: 'linear-gradient(to bottom right, rgba(18, 57, 124, 0.1), rgba(145, 210, 11, 0.1))', borderColor: '#91d20b' }}>
                <div className="text-center mb-6">
                  <div className="text-5xl font-bold mb-2" style={{ color: '#12397c' }}>${getQuotePrice()}</div>
                  <div className="text-gray-600">Estimated Quote</div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b" style={{ borderColor: 'rgba(145, 210, 11, 0.3)' }}>
                    <span className="text-gray-600">Vehicle Type:</span>
                    <span className="font-semibold text-gray-900 capitalize">{formData.vehicleType}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b" style={{ borderColor: 'rgba(145, 210, 11, 0.3)' }}>
                    <span className="text-gray-600">Vehicle:</span>
                    <span className="font-semibold text-gray-900">{formData.vehicleYear} {formData.vehicleMake} {formData.vehicleModel}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b" style={{ borderColor: 'rgba(145, 210, 11, 0.3)' }}>
                    <span className="text-gray-600">Coverage:</span>
                    <span className="font-semibold text-gray-900">{wrapOptions.find(opt => opt.id === formData.wrapCoverage)?.name}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Contact:</span>
                    <span className="font-semibold text-gray-900">{formData.email}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg p-4 border" style={{ backgroundColor: 'rgba(18, 57, 124, 0.1)', borderColor: '#12397c' }}>
                <p className="text-sm" style={{ color: '#12397c' }}>
                  <strong>Next Steps:</strong> A member of our team will reach out to you within 24 hours to schedule a consultation and provide a detailed quote based on your specific needs.
                </p>
              </div>
            </div>
          )}

          {step < 5 && (
            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <button
                  onClick={prevStep}
                  className="px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
              )}
              <button
                onClick={step === 4 ? handleSubmit : nextStep}
                disabled={!isStepValid()}
                className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                  isStepValid()
                    ? 'text-black'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                style={isStepValid() ? { backgroundColor: '#91d20b' } : {}}
                onMouseEnter={(e) => isStepValid() && (e.target.style.backgroundColor = '#7ab809')}
                onMouseLeave={(e) => isStepValid() && (e.target.style.backgroundColor = '#91d20b')}
              >
                {step === 4 ? 'Get My Quote' : 'Continue'}
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}