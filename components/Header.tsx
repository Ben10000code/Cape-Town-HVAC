
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ThermometerSun } from 'lucide-react';
import { ChevronDown, Menu, X, Sparkles, Phone } from './icons';

const serviceLinks = [
  { name: 'A/C Installation', path: '/air-conditioning-installation-cape-town' },
  { name: 'A/C Repair', path: '/aircon-repair-cape-town' },
  { name: 'A/C Service & Cleaning', path: '/aircon-service-cape-town' },
]

const commercialLinks = [
  { name: 'Commercial Maintenance', path: '/commercial-hvac-maintenance-cape-town' },
  { name: 'Hotel & Hospitality', path: '/hotel-hvac-services-cape-town' },
  { name: 'Office Buildings', path: '/office-building-hvac-cape-town' },
  { name: 'Restaurant & Kitchens', path: '/restaurant-hvac-cape-town' },
  { name: 'Retail Stores', path: '/retail-store-aircon-cape-town' },
];

const suburbLinks = [
  { name: 'Constantia', path: '/aircon-repair-constantia' },
  { name: 'Camps Bay', path: '/hvac-services-camps-bay' },
  { name: 'Cape Town CBD', path: '/office-aircon-cape-town-cbd' },
  { name: 'Durbanville', path: '/aircon-repair-durbanville' },
  { name: 'Claremont', path: '/aircon-services-claremont' },
  { name: 'More Areas...', path: '/contact', special: true },
];

const NavItem: React.FC<{ to: string; children: React.ReactNode; isAIAssistant?: boolean }> = ({ to, children, isAIAssistant }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${
        isActive ? 'text-brand-blue' : isAIAssistant ? 'text-brand-blue bg-brand-yellow hover:bg-brand-yellow-dark' : 'text-gray-700 hover:text-brand-blue'
      }`
    }
  >
    {children}
  </NavLink>
);

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServiceDropdownOpen, setServiceDropdownOpen] = useState(false);
  const [isCommercialDropdownOpen, setCommercialDropdownOpen] = useState(false);
  const [isSuburbDropdownOpen, setIsSuburbDropdownOpen] = useState(false);


  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="bg-brand-red text-white text-center py-2 text-sm font-medium">
        <a href="tel:0829876543" className="flex items-center justify-center gap-2">
            <Phone className="w-4 h-4" /> EMERGENCY HVAC REPAIR: Call 082 987 6543 - 2 Hour Response
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center">
                <ThermometerSun className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold text-gray-800">Cape Town HVAC</div>
              <div className="text-xs text-gray-500">Professional Climate Solutions</div>
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center space-x-1">
             <NavItem to="/">Home</NavItem>
            <div className="relative">
              <button
                onClick={() => setServiceDropdownOpen(!isServiceDropdownOpen)}
                onBlur={() => setTimeout(() => setServiceDropdownOpen(false), 200)}
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-brand-blue flex items-center transition-colors"
              >
                Services <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {isServiceDropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                  <div className="py-1">
                    {serviceLinks.map(link => (
                      <Link key={link.path} to={link.path} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setServiceDropdownOpen(false)}>
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setCommercialDropdownOpen(!isCommercialDropdownOpen)}
                onBlur={() => setTimeout(() => setCommercialDropdownOpen(false), 200)}
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-brand-blue flex items-center transition-colors"
              >
                Commercial <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {isCommercialDropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                  <div className="py-1">
                    {commercialLinks.map(link => (
                      <Link key={link.path} to={link.path} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setCommercialDropdownOpen(false)}>
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setIsSuburbDropdownOpen(!isSuburbDropdownOpen)}
                onBlur={() => setTimeout(() => setIsSuburbDropdownOpen(false), 200)}
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-brand-blue flex items-center transition-colors"
              >
                Service Areas <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {isSuburbDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                  <div className="py-1">
                    {suburbLinks.map(link => (
                      <Link key={link.path} to={link.path} className={`block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 ${link.special ? 'font-bold text-brand-blue' : ''}`} onClick={() => setIsSuburbDropdownOpen(false)}>
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <NavItem to="/ai-assistant">
              <Sparkles className="h-4 w-4 text-brand-blue" /> AI Assistant
            </NavItem>
            <NavItem to="/contact">Contact</NavItem>
            <Link to="/emergency-hvac-repair-cape-town" className="ml-4 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-red hover:bg-brand-red-dark transition-colors">
              Emergency Call Out
            </Link>
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Home</Link>
            <Link to="/ai-assistant" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"><Sparkles className="h-5 w-5 text-brand-blue" />AI Assistant</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Contact</Link>
            
            <div className="pt-2">
                <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Services</p>
                {serviceLinks.map(link => (
                    <Link key={link.path} to={link.path} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">
                    {link.name}
                    </Link>
                ))}
            </div>
            <div className="pt-2">
                <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Commercial</p>
                {commercialLinks.map(link => (
                    <Link key={link.path} to={link.path} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">
                    {link.name}
                    </Link>
                ))}
            </div>
             <div className="pt-4 border-t">
              <Link to="/emergency-hvac-repair-cape-town" onClick={() => setIsMenuOpen(false)} className="block w-full text-center px-4 py-3 rounded-md text-base font-medium text-white bg-brand-red hover:bg-brand-red-dark">
                Emergency Call Out
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
