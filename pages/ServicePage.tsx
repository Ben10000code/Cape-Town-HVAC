import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { ServicePageData } from '../types';
import NotFoundPage from './NotFoundPage';
import { Phone, BuildingOffice, HomeModern, ClipboardList, Fire, ShieldCheck, Wrench, Snowflake, Zap } from '../components/icons';

const servicePages: Record<string, ServicePageData> = {
  // Core Services
  'aircon-installation': {
    name: "Air Conditioning Installation",
    title: "Professional Aircon Installation in Cape Town",
    keywords: "air conditioning installation cape town, residential aircon installation, commercial hvac installation",
    heroImage: "/images/modern-home-8889268_1920.jpg",
    intro: "Get the perfect climate control solution for your home or business with our professional installation service. We install all major brands and help you choose the most energy-efficient unit for your needs.",
    features: [
      { icon: <HomeModern className="h-10 w-10 text-brand-blue" />, title: "Residential & Commercial", description: "Expert installation for single rooms, entire homes, offices, and retail spaces." },
      { icon: <ShieldCheck className="h-10 w-10 text-brand-blue" />, title: "All Major Brands", description: "We are certified to install units from Daikin, Samsung, LG, Carrier, and more." },
      { icon: <ClipboardList className="h-10 w-10 text-brand-blue" />, title: "Free Consultation & Quote", description: "Our experts assess your space and provide a free, no-obligation quote." },
    ]
  },
  'aircon-repair': {
    name: "Air Conditioning Repair",
    title: "Fast & Reliable Aircon Repair Services",
    keywords: "aircon repair cape town, hvac system troubleshooting, air conditioning fault diagnosis",
    heroImage: "/images/services-762103_1920.jpg",
    intro: "Is your air conditioner not cooling, making strange noises, or leaking? Our expert technicians can diagnose and fix any problem quickly, restoring comfort to your home or office.",
    features: [
      { icon: <Wrench className="h-10 w-10 text-brand-blue" />, title: "Expert Fault Diagnosis", description: "We use advanced tools to accurately find the source of the problem, saving you time and money." },
      { icon: <Zap className="h-10 w-10 text-brand-blue" />, title: "Fast & Effective Repairs", description: "Our vans are stocked with common parts to ensure most repairs are completed on the first visit." },
      { icon: <ShieldCheck className="h-10 w-10 text-brand-blue" />, title: "All Brands & Models", description: "We have the expertise to repair any type of air conditioning unit, old or new." },
    ]
  },
   'aircon-service': {
    name: "Air Conditioning Service",
    title: "Aircon Service & Cleaning",
    keywords: "aircon service cape town, air conditioning cleaning service, hvac maintenance",
    heroImage: "/images/ai-generated-8110911_1920.jpg",
    intro: "Regular servicing is key to an efficient, long-lasting air conditioner. Our comprehensive service includes cleaning, inspection, and preventative maintenance to improve performance and air quality.",
    features: [
      { icon: <Snowflake className="h-10 w-10 text-brand-blue" />, title: "Improve Efficiency", description: "A clean system uses less electricity, lowering your bills and environmental impact." },
      { icon: <ShieldCheck className="h-10 w-10 text-brand-blue" />, title: "Better Air Quality", description: "We remove dust, mold, and bacteria from your unit, ensuring you breathe cleaner air." },
      { icon: <ClipboardList className="h-10 w-10 text-brand-blue" />, title: "Prevent Breakdowns", description: "Regular checks catch small issues before they become expensive repair jobs." },
    ]
  },

  // Commercial Services
  'commercial-maintenance': {
    name: "Commercial Maintenance",
    title: "Proactive Commercial HVAC Maintenance Contracts",
    keywords: "office air conditioning maintenance, commercial HVAC service, hvac maintenance contracts cape town",
    heroImage: "/images/commercial-air-conditioning-2571306_1920.jpg",
    intro: "Ensure your business runs smoothly with our comprehensive commercial HVAC maintenance plans. We prevent costly breakdowns, improve energy efficiency, and extend the lifespan of your equipment, saving you money in the long run.",
    features: [
      { icon: <ClipboardList className="h-10 w-10 text-brand-blue" />, title: "Scheduled Service Plans", description: "Customizable contracts tailored to your business needs, budget, and equipment." },
      { icon: <ShieldCheck className="h-10 w-10 text-brand-blue" />, title: "Preventative Care", description: "Thorough inspections, cleaning, and tune-ups to catch potential issues early." },
      { icon: <Phone className="h-10 w-10 text-brand-blue" />, title: "Priority Service", description: "Contract clients receive priority scheduling for any emergency repairs." },
    ]
  },
  'hotel-hvac': {
    name: "Hotel & Hospitality HVAC",
    title: "24/7 HVAC Services for Hotels & Hospitality",
    keywords: "hotel air conditioning service, hospitality HVAC maintenance cape town",
    heroImage: "/images/ai-generated-8810314_1920.jpg",
    intro: "Guest comfort is paramount. Our specialized hotel HVAC services ensure your guests enjoy a perfect stay, day or night. We offer discreet, rapid-response services to handle any issue without disturbing your clientele.",
    features: [
      { icon: <HomeModern className="h-10 w-10 text-brand-blue" />, title: "Guest Room Comfort", description: "Ensuring individual room units are quiet, responsive, and reliable for a perfect night's sleep." },
      { icon: <BuildingOffice className="h-10 w-10 text-brand-blue" />, title: "Common Area Climate", description: "Maintaining perfect temperatures in lobbies, conference rooms, and restaurants." },
      { icon: <Phone className="h-10 w-10 text-brand-blue" />, title: "24/7 Emergency Response", description: "Immediate assistance to resolve any HVAC failure and protect guest experience." },
    ]
  },
  'office-hvac': {
    name: "Office Building HVAC",
    title: "Office Building Climate Control Solutions",
    keywords: "office aircon maintenance, commercial climate control cape town",
    heroImage: "/images/air-7032932_1920.jpg",
    intro: "A comfortable office is a productive office. We design, install, and maintain HVAC systems for office buildings of all sizes, focusing on energy efficiency, air quality, and employee well-being.",
    features: [
      { icon: <BuildingOffice className="h-10 w-10 text-brand-blue" />, title: "Large-Scale Systems", description: "Expertise in central air systems, VRF/VRV, and building automation for any size office." },
      { icon: <ShieldCheck className="h-10 w-10 text-brand-blue" />, title: "Energy Efficiency", description: "Audits and upgrades to lower your operational costs and carbon footprint." },
      { icon: <Phone className="h-10 w-10 text-brand-blue" />, title: "Minimal Disruption", description: "We schedule maintenance and repairs to avoid impacting your business hours." },
    ]
  },
  'restaurant-hvac': {
    name: "Restaurant HVAC",
    title: "Specialized Restaurant & Kitchen HVAC",
    keywords: "restaurant air conditioning, kitchen ventilation repair cape town",
    heroImage: "/images/air-9023085_1920.jpg",
    intro: "From a cool dining room to a safe, well-ventilated kitchen, restaurant HVAC has unique demands. We provide solutions that ensure customer comfort, meet health and safety compliance, and handle the high demands of a commercial kitchen.",
    features: [
      { icon: <Fire className="h-10 w-10 text-brand-blue" />, title: "Kitchen Ventilation", description: "Expert installation and repair of kitchen hoods and exhaust systems to manage heat and fumes." },
      { icon: <ShieldCheck className="h-10 w-10 text-brand-blue" />, title: "Dining Area Comfort", description: "Balanced systems to keep diners comfortable without creating unpleasant drafts." },
      { icon: <ClipboardList className="h-10 w-10 text-brand-blue" />, title: "Health Code Compliance", description: "Ensuring your ventilation and air quality meet all municipal regulations." },
    ]
  },
  'retail-hvac': {
    name: "Retail Store Air Conditioning",
    title: "Retail & Shop Air Conditioning Services",
    keywords: "shop air conditioning service, retail HVAC maintenance cape town",
    heroImage: "/images/air-9023087_1920.jpg",
    intro: "Create a comfortable shopping experience that keeps customers in your store longer. We provide reliable and energy-efficient air conditioning for retail stores of all sizes.",
    features: [
      { icon: <BuildingOffice className="h-10 w-10 text-brand-blue" />, title: "Customer Comfort", description: "Maintain a pleasant temperature year-round to encourage browsing and purchasing." },
      { icon: <ShieldCheck className="h-10 w-10 text-brand-blue" />, title: "Energy Efficiency", description: "Reduce your overheads with modern, energy-saving HVAC systems and smart controls." },
      { icon: <Phone className="h-10 w-10 text-brand-blue" />, title: "Fast, Discreet Repairs", description: "We offer quick service to minimize disruption to your business and customers." },
    ]
  }
};


const ServicePage: React.FC = () => {
    const { serviceSlug } = useParams<{ serviceSlug: string }>();
    
    const data = serviceSlug ? servicePages[serviceSlug] : undefined;
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [data]);
    
    if (!data) {
        return <NotFoundPage />;
    }

    // SEO: meta description fallback
    const metaDescription = data ? `${data.title} - ${data.intro}` : 'Cape Town HVAC Services';
    // SEO: JSON-LD structured data for Service
    const jsonLd = data ? {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": data.name,
      "provider": {
        "@type": "LocalBusiness",
        "name": "Cape Town HVAC Services",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Cape Town",
          "addressRegion": "Western Cape",
          "addressCountry": "ZA"
        },
        "telephone": "+27871234567"
      },
      "areaServed": "Cape Town",
      "description": metaDescription,
      "url": window.location.href
    } : null;

    return (
        <>
          {data && (
            <Helmet>
              <title>{`${data.name} | Cape Town HVAC Services`}</title>
              <meta name="description" content={metaDescription} />
              <meta name="keywords" content={data.keywords} />
              <link rel="canonical" href={window.location.href} />
              <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
            </Helmet>
          )}
          <div className="bg-white">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden pt-14 bg-gray-900">
                <img
                    src={data.heroImage}
                    alt={`HVAC services for ${data.name}`}
                    className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent -z-10"></div>
                <div className="max-w-4xl mx-auto py-32 sm:py-48 text-center text-white px-4">
                    <p className="text-base font-semibold leading-7 text-brand-yellow">Cape Town HVAC Services</p>
                    <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
                        {data.title}
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">{data.intro}</p>
                    <div className="mt-10">
                        <Link to="/contact" className="rounded-lg bg-brand-yellow px-6 py-3.5 text-lg font-semibold text-brand-blue-dark shadow-sm hover:bg-brand-yellow-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow transition-colors">
                            Request This Service
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Section */}
             <section className="py-24 sm:py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Why Choose Our {data.name} Service?</h2>
                    <p className="mt-4 text-lg leading-8 text-gray-600">We deliver professional, reliable, and high-quality results every time.</p>
                </div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
                    {data.features.map((feature) => (
                    <div key={feature.title} className="text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                            {feature.icon}
                        </div>
                        <h3 className="mt-6 text-xl font-semibold leading-7 text-gray-900">{feature.title}</h3>
                        <p className="mt-2 text-base leading-7 text-gray-600">{feature.description}</p>
                    </div>
                    ))}
                </div>
                </div>
            </section>
            
            {/* Final CTA Section */}
            <section className="bg-brand-blue">
                <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Get Expert Help Today
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-blue-100">
                            Whether you need a new installation, an urgent repair, or a routine service, our team is ready to help. Contact us now for a fast, friendly, and free quote.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <a href="tel:0871234567" className="rounded-lg bg-white px-6 py-3 text-lg font-semibold text-brand-blue shadow-sm hover:bg-gray-100 flex items-center gap-x-2">
                                <Phone className="h-5 w-5" />
                                Call Our Service Desk
                            </a>
                            <Link to="/contact" className="text-lg font-semibold leading-6 text-white hover:text-brand-yellow">
                                Request a Quote Online <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
          </div>
        </>
    );
};

export default ServicePage;