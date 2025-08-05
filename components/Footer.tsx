
import React from 'react';
import { Link } from 'react-router-dom';
import { Thermometer, Phone, Mail } from './icons';
import { ThermometerSun } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center">
                    <ThermometerSun className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Cape Town HVAC</span>
            </Link>
            <p className="text-gray-400 text-sm mt-4">Your trusted partner for all heating, ventilation, and air conditioning needs in Cape Town.</p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-center">
                <Phone className="flex-shrink-0 h-5 w-5 text-brand-yellow" />
                <a href="tel:0829876543" className="ml-3 text-base text-white font-bold hover:text-brand-yellow">082 987 6543 (24/7 Emergency)</a>
              </li>
              <li className="flex items-center">
                <Mail className="flex-shrink-0 h-5 w-5 text-gray-400" />
                <a href="mailto:contact@capetownhvac.co.za" className="ml-3 text-base text-gray-300 hover:text-white">contact@capetownhvac.co.za</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Core Services</h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/air-conditioning-installation-cape-town" className="text-base text-gray-300 hover:text-brand-yellow">A/C Installation</Link></li>
              <li><Link to="/aircon-repair-cape-town" className="text-base text-gray-300 hover:text-brand-yellow">A/C Repair</Link></li>
              <li><Link to="/aircon-service-cape-town" className="text-base text-gray-300 hover:text-brand-yellow">A/C Servicing</Link></li>
              <li><Link to="/emergency-hvac-repair-cape-town" className="text-base text-gray-300 hover:text-brand-yellow">Emergency Services</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Commercial</h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/commercial-hvac-maintenance-cape-town" className="text-base text-gray-300 hover:text-brand-yellow">Maintenance Contracts</Link></li>
              <li><Link to="/hotel-hvac-services-cape-town" className="text-base text-gray-300 hover:text-brand-yellow">Hotel HVAC</Link></li>
              <li><Link to="/office-building-hvac-cape-town" className="text-base text-gray-300 hover:text-brand-yellow">Office Buildings</Link></li>
              <li><Link to="/restaurant-hvac-cape-town" className="text-base text-gray-300 hover:text-brand-yellow">Restaurant HVAC</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Common Issues</h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/aircon-not-cooling-cape-town" className="text-base text-gray-300 hover:text-brand-yellow">Not Cooling</Link></li>
              <li><Link to="/aircon-water-leak-repair" className="text-base text-gray-300 hover:text-brand-yellow">Water Leaking</Link></li>
              <li><Link to="/noisy-air-conditioner-repair" className="text-base text-gray-300 hover:text-brand-yellow">Noisy Unit</Link></li>
              <li><Link to="/load-shedding-aircon-solutions" className="text-base text-gray-300 hover:text-brand-yellow">Load Shedding</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Resources</h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/free-aircon-maintenance-checklist" className="text-base text-gray-300 hover:text-brand-yellow">Maintenance Checklist</Link></li>
              <li><Link to="/hvac-energy-saving-guide-cape-town" className="text-base text-gray-300 hover:text-brand-yellow">Energy Saving Guide</Link></li>
              <li><Link to="/aircon-troubleshooting-guide" className="text-base text-gray-300 hover:text-brand-yellow">Troubleshooting Guide</Link></li>
              <li><Link to="/ai-assistant" className="text-base text-gray-300 hover:text-brand-yellow">AI Assistant</Link></li>
            </ul>
          </div>

        </div>
        <div className="mt-16 border-t border-gray-700 pt-8">
          <p className="text-base text-gray-400 text-center">&copy; {new Date().getFullYear()} Cape Town HVAC Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
