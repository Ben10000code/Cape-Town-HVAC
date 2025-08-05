import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Phone, Zap, ShieldCheck, Wrench } from '../components/icons';

const EmergencyPage: React.FC = () => {
  const metaDescription = "24/7 emergency HVAC repairs in Cape Town. Fast response for air conditioning and heating breakdowns. Call now for immediate assistance.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Emergency HVAC Repair",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Cape Town HVAC Services",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Cape Town",
        "addressRegion": "Western Cape",
        "addressCountry": "ZA"
      },
      "telephone": "+27829876543"
    },
    "areaServed": "Cape Town",
    "description": metaDescription,
    "url": window.location.href
  };
  return (
    <>
      <Helmet>
        <title>Emergency HVAC Repairs in Cape Town | Cape Town HVAC Services</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content="emergency hvac repair, 24/7 aircon repair, cape town, urgent heating repair" />
        <link rel="canonical" href={window.location.href} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <div className="bg-white">
      {/* Hero Section */}
      <div 
        className="relative isolate overflow-hidden bg-gray-900 pt-14"
        style={{
            backgroundImage: `url('/images/air-7032932_1920.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-brand-red-dark/80 -z-10" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto py-32 sm:py-48 text-center text-white px-4 z-20">
          <p className="text-lg font-semibold leading-8 text-brand-yellow">24/7 HVAC Emergency Service</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl animate-pulse">
            Get Help in 2 Hours
          </h1>
          <p className="mt-6 text-xl leading-8">
            Aircon or heating failed? We're on our way.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="tel:0829876543" className="w-full sm:w-auto flex items-center justify-center gap-x-3 rounded-lg bg-brand-yellow px-8 py-4 text-2xl font-semibold text-brand-blue-dark shadow-lg hover:bg-brand-yellow-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow transition-colors">
              <Phone className="h-7 w-7" />
              CALL NOW: 082 987 6543
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-200">Available on weekends & public holidays.</p>
        </div>
      </div>

      {/* Why Call Us Section */}
      <section className="bg-white py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">When You Need Help FAST</h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">We are Cape Town's most trusted emergency HVAC response team.</p>
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-red-100">
                <Zap className="h-8 w-8 text-brand-red" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-gray-900">Lightning-Fast Response</h3>
              <p className="mt-2 text-gray-600">We guarantee a technician at your door within 2 hours of your call, anywhere in Cape Town.</p>
            </div>
            <div className="flex flex-col items-center">
               <div className="flex items-center justify-center h-16 w-16 rounded-full bg-red-100">
                <Wrench className="h-8 w-8 text-brand-red" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-gray-900">All Brands & Models</h3>
              <p className="mt-2 text-gray-600">Our expert technicians are equipped to repair any air conditioner or heating system, regardless of brand.</p>
            </div>
            <div className="flex flex-col items-center">
               <div className="flex items-center justify-center h-16 w-16 rounded-full bg-red-100">
                <ShieldCheck className="h-8 w-8 text-brand-red" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-gray-900">Transparent Pricing</h3>
              <p className="mt-2 text-gray-600">No hidden fees. We provide a clear, upfront quote before any work begins so you know exactly what to expect.</p>
            </div>
          </div>
        </div>
      </section>

       {/* Common Problems Section */}
       <section className="bg-gray-50 py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Common Emergency Issues We Fix</h2>
            <div className="mt-10 bg-white p-8 rounded-xl shadow-lg">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-lg text-gray-700">
                  <li className="flex items-center"><Zap className="h-5 w-5 text-brand-yellow mr-3 flex-shrink-0" />Aircon not cooling</li>
                  <li className="flex items-center"><Zap className="h-5 w-5 text-brand-yellow mr-3 flex-shrink-0" />System won't turn on</li>
                  <li className="flex items-center"><Zap className="h-5 w-5 text-brand-yellow mr-3 flex-shrink-0" />Strange noises or vibrations</li>
                  <li className="flex items-center"><Zap className="h-5 w-5 text-brand-yellow mr-3 flex-shrink-0" />Water leaks from unit</li>
                  <li className="flex items-center"><Zap className="h-5 w-5 text-brand-yellow mr-3 flex-shrink-0" />Bad odors from vents</li>
                  <li className="flex items-center"><Zap className="h-5 w-5 text-brand-yellow mr-3 flex-shrink-0" />Thermostat not working</li>
              </ul>
            </div>
            <p className="text-center mt-8 text-gray-600">If you're experiencing any of these issues, don't hesitate. Call us immediately!</p>
        </div>
       </section>
      
      {/* Final CTA */}
      <section className="bg-brand-red">
        <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Don't Suffer in the Heat or Cold.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-red-100">
                A functioning HVAC system is essential for your comfort and safety. Let our experts fix it now.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
                <a href="tel:0829876543" className="rounded-lg bg-brand-yellow px-8 py-4 text-xl font-semibold text-brand-blue-dark shadow-lg hover:bg-brand-yellow-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow">
                Call Our 24/7 Hotline
                </a>
            </div>
            </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default EmergencyPage;