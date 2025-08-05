import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { SuburbData } from '../types';
import NotFoundPage from './NotFoundPage';
import { Phone, ShieldCheck, Wrench, Snowflake, Zap } from '../components/icons';

const suburbs: Record<string, SuburbData> = {
  constantia: {
    name: "Constantia",
    title: "Expert Aircon Repair & Maintenance in Constantia",
    keywords: "Constantia air conditioning repair, HVAC services Constantia",
    heroImage: "/images/ai-generated-8110911_1920.jpg",
    intro: "For residents of Constantia seeking premium, reliable HVAC services, we offer specialized solutions to maintain the comfort and tranquility of your home. Our technicians are discreet, professional, and experts in high-end systems.",
    services: ["High-end residential system maintenance", "Quiet-operation unit installation", "Wine cellar cooling systems", "Emergency repairs"]
  },
  'camps-bay': {
    name: "Camps Bay",
    title: "Premier HVAC Services for Camps Bay & Clifton",
    keywords: "HVAC services Camps Bay, air conditioning Clifton",
    heroImage: "/images/ai-generated-8810314_1920.jpg",
    intro: "With stunning views comes the need for perfect indoor climate control. We provide fast, effective air conditioning services in Camps Bay and Clifton, ensuring your sea-facing property remains a cool oasis.",
    services: ["Corrosion-resistant outdoor units", "Emergency seaside repairs", "Boutique hotel & guesthouse maintenance", "Energy-efficient cooling solutions"]
  },
  'va-waterfront': {
    name: "V&A Waterfront",
    title: "Commercial HVAC for the V&A Waterfront",
    keywords: "commercial HVAC V&A Waterfront, retail air conditioning",
    heroImage: "/images/air-7032932_1920.jpg",
    intro: "The V&A Waterfront is a world-class destination that demands flawless operation. We provide 24/7 commercial HVAC services to hotels, retail stores, and restaurants, ensuring optimal comfort for your patrons.",
    services: ["Retail store climate control", "Restaurant kitchen ventilation", "Hotel HVAC maintenance contracts", "24/7 emergency response"]
  },
  'cape-town-cbd': {
    name: "Cape Town CBD",
    title: "Office Aircon Services in Cape Town CBD",
    keywords: "office aircon Cape Town CBD, commercial HVAC Cape Town",
    heroImage: "/images/air-9023085_1920.jpg",
    intro: "Maintain productivity and employee comfort in your Cape Town CBD office with our expert commercial HVAC services. We specialize in minimizing disruption and maximizing energy efficiency for high-rise buildings.",
    services: ["Office building climate control", "Scheduled maintenance plans", "Energy efficiency audits", "Fast-response repair services"]
  },
  'century-city': {
    name: "Century City",
    title: "Corporate & Retail HVAC in Century City",
    keywords: "HVAC services Century City, office air conditioning",
    heroImage: "/images/air-9023087_1920.jpg",
    intro: "We are the trusted HVAC partner for businesses in the bustling commercial hub of Century City. From large corporate offices to retail spaces, we deliver reliable and efficient climate solutions.",
    services: ["Commercial HVAC installation", "Proactive maintenance contracts", "Building management system integration", "Data center cooling"]
  },
  bishopscourt: {
    name: "Bishopscourt",
    title: "Discreet & Professional HVAC for Bishopscourt",
    keywords: "aircon maintenance Bishopscourt, high-end HVAC Bishopscourt",
    heroImage: "/images/air-conditioner-1185041_1920.jpg",
    intro: "We provide Bishopscourt residents with HVAC services that match the prestige of the area. Our technicians are trained to work on sophisticated systems with the utmost care and professionalism.",
    services: ["Integrated climate control systems", "Architectural grille and vent solutions", "Silent-running unit servicing", "Priority emergency call-outs"]
  },
  'sandton-ct': {
    name: "Sandton (Cape Town)",
    title: "Financial District Commercial HVAC Services",
    keywords: "aircon repair Sandton Cape Town, commercial hvac financial district",
    heroImage: "/images/air-conditioner-3629396_1920.jpg",
    intro: "For the demanding environment of Cape Town's financial hubs, we provide robust and reliable commercial HVAC solutions. We ensure your critical infrastructure and office spaces are perfectly climate-controlled.",
    services: ["Precision data-center cooling", "High-rise office maintenance", "After-hours servicing", "Energy management solutions"]
  },
  'sea-point': {
    name: "Sea Point",
    title: "Aircon Services for Sea Point Apartments",
    keywords: "aircon services Sea Point, hvac repair Sea Point",
    heroImage: "/images/air-conditioner-6605973_1920.jpg",
    intro: "Living on the Atlantic Seaboard requires durable HVAC solutions. We offer expert installation and maintenance of corrosion-resistant air conditioning units perfect for Sea Point's apartments and homes.",
    services: ["Apartment aircon installations", "Balcony unit repairs & servicing", "Salt-damage prevention & treatment", "Fast local repairs"]
  },
  'green-point': {
    name: "Green Point",
    title: "HVAC Repair & Service in Green Point",
    keywords: "hvac repair Green Point, air-conditioning Green Point",
    heroImage: "/images/air-conditioner-8810313_1920.jpg",
    intro: "From modern apartments to bustling cafes, Green Point residents and businesses can rely on us for prompt and professional HVAC services. We're your local experts for keeping Green Point cool.",
    services: ["Residential & light commercial HVAC", "Trendy cafe & restaurant aircon", "Scheduled maintenance plans", "Energy-efficient upgrades"]
  },
  woodstock: {
    name: "Woodstock",
    title: "Air Conditioning for Woodstock Lofts & Offices",
    keywords: "air conditioning Woodstock, office aircon Woodstock",
    heroImage: "/images/air-conditioner-9023082_1280.jpg",
    intro: "For the creative heart of Cape Town, we provide stylish and effective air conditioning solutions. We service modern office spaces, loft apartments, and retail stores throughout Woodstock.",
    services: ["Industrial-style ducted systems", "Loft apartment air conditioning", "Creative studio climate control", "Emergency repair services"]
  },
  observatory: {
    name: "Observatory",
    title: "Aircon Maintenance & Repair in Observatory",
    keywords: "aircon maintenance Observatory, HVAC repair Observatory",
    heroImage: "/images/air-conditioner-9023084_1920.jpg",
    intro: "We offer affordable and reliable aircon services for homes and businesses in Observatory. Keep your student accommodation, family home, or quirky shop comfortable all year round.",
    services: ["Affordable maintenance plans", "Student accommodation servicing", "Fast repair call-outs", "Second-hand unit inspections"]
  },
  durbanville: {
    name: "Durbanville",
    title: "Durbanville Aircon Repair & Installation",
    keywords: "aircon repair Durbanville, HVAC services Durbanville",
    heroImage: "/images/air-conditioner-9023086_1920.jpg",
    intro: "Serving the growing families and businesses of the Northern Suburbs, we are Durbanville's number one choice for air conditioning installation, maintenance, and repair services.",
    services: ["Full home ducted systems", "Wine estate cellar cooling", "New development installations", "Family home maintenance plans"]
  },
  bellville: {
    name: "Bellville",
    title: "HVAC Services for Bellville & Surrounds",
    keywords: "hvac services Bellville, air conditioning Bellville",
    heroImage: "/images/aircon-5970232_1920.jpg",
    intro: "We provide comprehensive HVAC services to the commercial and residential heart of the Northern Suburbs. From large medical facilities to family homes, we have Bellville covered.",
    services: ["Commercial & industrial HVAC", "Medical facility air purification", "Residential repairs and services", "24/7 emergency response"]
  },
  parow: {
    name: "Parow",
    title: "Air Conditioning Solutions in Parow",
    keywords: "air conditioning Parow, aircon repair Parow",
    heroImage: "/images/commercial-air-conditioning-2571306_1920.jpg",
    intro: "For reliable and cost-effective air conditioning services in Parow, look no further. We offer expert repairs and maintenance for both businesses and homes in the area.",
    services: ["Industrial and commercial repairs", "Retail store air conditioning", "Affordable home aircon servicing", "Fast, local technician dispatch"]
  },
  claremont: {
    name: "Claremont",
    title: "Claremont's #1 Aircon Service Provider",
    keywords: "aircon services Claremont, hvac repair Claremont",
    heroImage: "/images/condenser-unit-6605975_1920.jpg",
    intro: "We are the trusted HVAC provider for homes, schools, and businesses in Claremont. Our local technicians provide prompt, reliable service to keep your environment perfectly comfortable.",
    services: ["Residential aircon maintenance", "School & college HVAC services", "Retail & office air conditioning", "Emergency repair services"]
  },

  rondebosch: {
    name: "Rondebosch",
    title: "HVAC Repair & Maintenance in Rondebosch",
    keywords: "hvac repair Rondebosch, aircon services Rondebosch",
    heroImage: "/images/heat-pump-6209793_1920.jpg",
    intro: "We provide expert HVAC services to the historic homes and renowned schools of Rondebosch. Trust us to maintain your comfort with our professional and reliable team.",
    services: ["Heritage home system integration", "Student housing maintenance plans", "Quiet and efficient unit installation", "Local, reliable repairs"]
  },
  wynberg: {
    name: "Wynberg",
    title: "Air Conditioning Services for Wynberg",
    keywords: "air conditioning Wynberg, HVAC Wynberg",
    heroImage: "/images/heat-pump-8311802_1920.png",
    intro: "From Upper Wynberg homes to bustling main road businesses, we offer a full range of air conditioning services. Count on us for quality installations, repairs, and maintenance.",
    services: ["Residential system installations", "Commercial property maintenance", "Fast fault diagnosis and repair", "Energy-saving consultations"]
  }
};


const SuburbPage: React.FC = () => {
    const { suburbSlug } = useParams<{ suburbSlug: string }>();
    
    const data = suburbSlug ? suburbs[suburbSlug] : undefined;
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [data]);
    
    if (!data) {
        return <NotFoundPage />;
    }

    // SEO: meta description fallback
    const metaDescription = data ? `${data.title} - ${data.intro}` : 'Cape Town HVAC Services';
    // SEO: JSON-LD structured data for LocalBusiness
    const jsonLd = data ? {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": `${data.name} HVAC Services`,
      "image": `${window.location.origin}${data.heroImage}`,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": data.name,
        "addressRegion": "Western Cape",
        "addressCountry": "ZA"
      },
      "url": window.location.href,
      "telephone": "+27871234567",
      "description": metaDescription
    } : null;

    return (
        <>
          {data && (
            <Helmet>
              <title>{`${data.name} HVAC Services | Cape Town HVAC`}</title>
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
                    alt={`Scenic view of ${data.name}, Cape Town`}
                    className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent -z-10"></div>
                <div className="max-w-4xl mx-auto py-32 sm:py-48 text-center text-white px-4">
                    <p className="text-lg font-semibold leading-8 text-brand-yellow">{data.name} Service Area</p>
                    <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
                        {data.title}
                    </h1>
                    <div className="mt-10">
                        <Link to="/contact" className="rounded-lg bg-brand-yellow px-6 py-3.5 text-lg font-semibold text-brand-blue-dark shadow-sm hover:bg-brand-yellow-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow transition-colors">
                        Book a Technician in {data.name}
                        </Link>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 sm:py-32 grid grid-cols-1 lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Your Local {data.name} HVAC Specialists</h2>
                        <p className="mt-6 text-lg leading-8 text-gray-600">{data.intro}</p>
                        
                        <div className="mt-12 bg-white p-8 rounded-xl shadow-lg">
                            <h3 className="text-2xl font-bold tracking-tight text-gray-900">Services We Offer in {data.name}</h3>
                            <ul className="mt-6 space-y-4">
                                {data.services.map((service, index) => (
                                    <li key={index} className="flex items-center">
                                        <ShieldCheck className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
                                        <span className="text-gray-700">{service}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    
                    {/* Sidebar CTA */}
                    <aside className="bg-white p-8 rounded-2xl shadow-lg self-start sticky top-32">
                        <h3 className="text-2xl font-bold text-gray-900">Why Choose Us?</h3>
                        <ul className="mt-4 space-y-5 text-gray-700">
                            <li className="flex items-start"><Zap className="h-5 w-5 text-brand-blue mr-3 mt-1 flex-shrink-0" /><div><strong>Fast, Local Technicians</strong><br/>We have teams dedicated to serving {data.name} promptly.</div></li>
                            <li className="flex items-start"><Wrench className="h-5 w-5 text-brand-blue mr-3 mt-1 flex-shrink-0" /><div><strong>Expert Diagnosis</strong><br/>We quickly identify and fix any HVAC issue.</div></li>
                            <li className="flex items-start"><Snowflake className="h-5 w-5 text-brand-blue mr-3 mt-1 flex-shrink-0" /><div><strong>Satisfaction Guaranteed</strong><br/>We ensure you are 100% happy with our work.</div></li>
                        </ul>
                        <Link to="/emergency-hvac-repair-cape-town" className="mt-8 w-full block text-center rounded-lg bg-brand-red px-4 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-red-dark transition-colors">
                            Need Emergency Help?
                        </Link>
                    </aside>
                </div>
            </div>
            
            {/* Final CTA Section */}
            <section className="bg-brand-blue">
                <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Ready for a Perfect Climate in {data.name}?
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-blue-100">
                            Contact us today for a free, no-obligation quote for any installation or maintenance service in your area.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <a href="tel:0871234567" className="rounded-lg bg-white px-6 py-3 text-lg font-semibold text-brand-blue shadow-sm hover:bg-gray-100 flex items-center gap-x-2">
                                <Phone className="h-5 w-5" />
                                Call for a Quote
                            </a>
                            <Link to="/contact" className="text-lg font-semibold leading-6 text-white hover:text-brand-yellow">
                                Use Our Contact Form <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
        </>
    );
};

export default SuburbPage;