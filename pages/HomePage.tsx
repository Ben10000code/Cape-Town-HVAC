import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Service, Testimonial } from '../types';
import { Zap, Snowflake, Wrench, Phone, Star, ShieldCheck } from '../components/icons';

const services: Service[] = [
  {
    icon: <Zap className="h-8 w-8 text-brand-blue" />,
    title: 'Emergency Repairs',
    description: '24/7 availability with a 2-hour response time for urgent HVAC issues.',
  },
  {
    icon: <Snowflake className="h-8 w-8 text-brand-blue" />,
    title: 'New Installations',
    description: 'Professional installation of all major air conditioning brands for homes and offices.',
  },
  {
    icon: <Wrench className="h-8 w-8 text-brand-blue" />,
    title: 'Regular Maintenance',
    description: 'Scheduled servicing to keep your system running efficiently and prevent breakdowns.',
  },
];

const testimonials: Testimonial[] = [
    {
        quote: "Incredible service! Our aircon died during a heatwave, and they had a technician here within 90 minutes. Lifesavers!",
        author: "Sarah J.",
        location: "Camps Bay"
    },
    {
        quote: "The team was professional, clean, and the new office HVAC system they installed works perfectly. Highly recommend their commercial services.",
        author: "David L, Office Manager",
        location: "Century City"
    },
    {
        quote: "Finally, an honest and reliable HVAC company in Cape Town. Their maintenance plan is affordable and has saved us from costly repairs.",
        author: "Thabo M.",
        location: "Constantia"
    }
];

const TrustSignal: React.FC<{ icon: React.ReactNode; title: string; text: string }> = ({ icon, title, text }) => (
    <div className="flex items-start">
        <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
            {icon}
        </div>
        <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="mt-1 text-gray-600">{text}</p>
        </div>
    </div>
);


const HomePage: React.FC = () => {
  // SEO meta
  const metaTitle = "Cape Town HVAC Services | Aircon Installation, Repair & Maintenance";
  const metaDescription = "Cape Town's trusted HVAC experts. Emergency repairs, new installations, and maintenance for homes and businesses. Fast, reliable, and local service across all suburbs.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Cape Town HVAC Services",
    "image": `${window.location.origin}/images/ai-generated-8110911_1920.jpg`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Cape Town",
      "addressRegion": "Western Cape",
      "addressCountry": "ZA"
    },
    "url": window.location.href,
    "telephone": "+27871234567",
    "description": metaDescription
  };
  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content="HVAC, air conditioning, repair, installation, Cape Town, emergency, maintenance" />
        <link rel="canonical" href={window.location.href} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-red-50 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-red-100 text-brand-red px-4 py-2 rounded-full inline-flex items-center mb-6">
                <Zap className="w-4 h-4 mr-2" />
                24/7 EMERGENCY HVAC REPAIR
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Cape Town's <span className="text-brand-blue">Trusted HVAC</span> Experts
              </h1>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                From emergency repairs in Constantia to commercial installations in Century City, we provide 
                fast, reliable service across all Cape Town suburbs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link to="/emergency-hvac-repair-cape-town" className="bg-brand-red text-white px-8 py-3 rounded-lg hover:bg-brand-red-dark transition-colors font-medium text-lg flex items-center justify-center gap-2">
                  <Zap className="w-5 h-5"/> Emergency Repair
                </Link>
                <Link to="/contact" className="border-2 border-brand-blue text-brand-blue px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium flex items-center justify-center">
                  Get Free Quote
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <img 
                  src="/images/ai-generated-8110911_1920.jpg" 
                  alt="HVAC Technician Repairing Air Conditioning in Cape Town" 
                  className="w-full h-auto object-cover rounded-2xl shadow-xl"
                />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base font-semibold leading-7 text-brand-blue">Our Services</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Comprehensive HVAC Solutions</p>
            <p className="mt-6 text-lg leading-8 text-gray-600">From emergency repairs to scheduled maintenance, we have you covered.</p>
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow text-center">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 mb-6">
                    {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                <p className="mt-4 text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Your Local Cape Town Experts</h2>
                <p className="mt-4 text-lg text-gray-600">With over 15 years of experience serving the Cape Town area, we pride ourselves on reliability, professionalism, and customer satisfaction. We're not just technicians; we're your neighbors.</p>
                <div className="mt-10 space-y-8">
                    <TrustSignal icon={<Zap className="h-6 w-6 text-brand-blue"/>} title="24/7 Emergency Service" text="Day or night, we're ready to respond to your HVAC emergencies." />
                    <TrustSignal icon={<ShieldCheck className="h-6 w-6 text-brand-blue"/>} title="Certified & Insured" text="Our technicians are fully certified and insured for your peace of mind." />
                    <TrustSignal icon={<Star className="h-6 w-6 text-brand-blue" fill="currentColor"/>} title="100% Satisfaction Guarantee" text="We stand by our work and ensure you're completely happy with the results." />
                </div>
            </div>
            <div className="h-96 lg:h-[32rem] w-full bg-cover bg-center rounded-2xl shadow-xl" style={{backgroundImage: `url(/images/ai-generated-8810314_1920.jpg)`}}>
            </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">What Our Clients Say</h2>
          </div>
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.author} className="bg-white p-8 rounded-2xl shadow-lg flex flex-col">
                <div className="flex-grow">
                    <div className="flex text-brand-yellow">
                        {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current"/>)}
                    </div>
                    <p className="mt-6 text-gray-600 italic">"{testimonial.quote}"</p>
                </div>
                <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="font-bold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <div className="relative isolate overflow-hidden bg-brand-blue px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Need Fast & Reliable HVAC Service?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100">
                Don't wait for a small problem to become a big one. Contact our team today for a fast, free quote on any repair, maintenance, or installation job.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link
                to="/contact"
                className="rounded-md bg-white px-6 py-3 text-lg font-semibold text-brand-blue shadow-sm hover:bg-gray-100"
                >
                Get a Free Quote
                </Link>
                <a href="tel:0829876543" className="flex items-center gap-2 text-lg font-semibold leading-6 text-white hover:text-brand-yellow">
                <Phone className="h-5 w-5" />
                Call Emergency Line
                </a>
            </div>
            </div>
        </div>
        </section>
    </div>
  </>
  );
};

export default HomePage;