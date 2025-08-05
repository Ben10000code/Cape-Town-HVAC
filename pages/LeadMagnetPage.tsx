import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { LeadMagnetData } from '../types';
import NotFoundPage from './NotFoundPage';
import { ShieldCheck, DocumentArrowDown, Mail } from '../components/icons';
import { Helmet } from 'react-helmet';

const leadMagnets: Record<string, LeadMagnetData> = {
  'maintenance-checklist': {
    name: "Maintenance Checklist",
    title: "Free DIY Aircon Maintenance Checklist",
    keywords: "free aircon maintenance checklist, diy hvac maintenance",
    heroImage: "/images/ai-generated-8110911_1920.jpg",
    intro: "Extend the life of your air conditioner and improve its efficiency with our easy-to-follow DIY maintenance checklist. A few simple steps can save you money on repairs and electricity bills.",
    benefits: [
      "Lower your monthly electricity bills.",
      "Improve your home's air quality.",
      "Catch small problems before they become expensive repairs.",
      "Ensure your system is ready for summer heatwaves."
    ],
    formTitle: "Get Your FREE Checklist Now"
  },
  'energy-saving-guide': {
    name: "Energy Saving Guide",
    title: "The Ultimate HVAC Energy Saving Guide for Cape Town",
    keywords: "hvac energy saving guide cape town, reduce aircon costs",
    heroImage: "/images/ai-generated-8810314_1920.jpg",
    intro: "Your air conditioner is one of the biggest energy consumers in your home. Our free guide is packed with practical tips to reduce your HVAC energy consumption without sacrificing comfort.",
    benefits: [
      "Discover the optimal thermostat settings for Cape Town's climate.",
      "Learn how simple home adjustments can boost AC efficiency.",
      "Understand when it's more cost-effective to repair vs. replace.",
      "Tips for managing energy use during load shedding."
    ],
    formTitle: "Download the FREE Guide"
  },
  'troubleshooting-guide': {
    name: "Troubleshooting Guide",
    title: "Simple DIY Aircon Troubleshooting Guide",
    keywords: "aircon troubleshooting guide, fix common ac problems",
    heroImage: "/images/air-7032932_1920.jpg",
    intro: "Before you call for a repair, check our simple troubleshooting guide. You might be able to fix common issues like a non-responsive remote or a tripped breaker yourself in just a few minutes!",
    benefits: [
      "Solve simple problems without a call-out fee.",
      "Understand what's happening with your unit.",
      "Know when a problem is simple vs. when to call a pro.",
      "Feel more confident managing your home's HVAC system."
    ],
    formTitle: "Get Your FREE Troubleshooting Guide"
  }
};

const LeadMagnetPage: React.FC = () => {
    const { guideSlug } = useParams<{ guideSlug: string }>();
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const data = guideSlug ? leadMagnets[guideSlug] : undefined;
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [data]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Lead magnet form submitted:', formData);
        setIsSubmitted(true);
    };

    if (!data) {
        return <NotFoundPage />;
    }

    // SEO: meta description fallback
    const metaDescription = data.intro || 'Free HVAC resources for Cape Town.';
    // SEO: JSON-LD structured data for CreativeWork
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "name": data.title,
      "description": metaDescription,
      "url": window.location.href,
      "author": {
        "@type": "Organization",
        "name": "Cape Town HVAC Services"
      }
    };

    return (
      <>
        <Helmet>
          <title>{`${data.name} | Cape Town HVAC Services`}</title>
          <meta name="description" content={metaDescription} />
          <meta name="keywords" content={data.keywords} />
          <link rel="canonical" href={window.location.href} />
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        </Helmet>
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden bg-brand-blue pt-14">
                <img
                    src={data.heroImage}
                    alt={`Cover image for ${data.name}`}
                    className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
                />
                <div className="max-w-4xl mx-auto py-24 sm:py-32 text-center text-white px-4">
                    <p className="text-base font-semibold leading-7 text-brand-yellow">Free Resource</p>
                    <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{data.title}</h1>
                    <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">{data.intro}</p>
                </div>
            </div>

            {/* Content & Form Section */}
            <div className="bg-gray-50">
                <div className="py-24 sm:py-32">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Benefits List */}
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900">What You'll Learn</h2>
                            <p className="mt-4 text-lg text-gray-600">This free guide will empower you to take control of your home's comfort and expenses.</p>
                            <ul className="mt-8 space-y-4">
                                {data.benefits.map((benefit, index) => (
                                    <li key={index} className="flex items-start">
                                        <ShieldCheck className="flex-shrink-0 h-6 w-6 text-green-500 mr-3 mt-1" />
                                        <span className="text-gray-700">{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        {/* Form */}
                        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-2xl">
                            {isSubmitted ? (
                                <div className="text-center">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                                    <ShieldCheck className="h-10 w-10 text-green-600" />
                                    </div>
                                    <h3 className="mt-6 text-2xl font-semibold text-gray-900">Thank You!</h3>
                                    <p className="mt-2 text-gray-600">Your guide is on its way to your inbox. You can also download it directly below.</p>
                                    <a
                                        href="#"
                                        onClick={(e) => e.preventDefault()} // Dummy link
                                        className="mt-8 inline-flex items-center gap-x-2 rounded-lg bg-brand-blue px-6 py-3.5 text-lg font-semibold text-white shadow-sm hover:bg-brand-blue-dark"
                                    >
                                        <DocumentArrowDown className="h-6 w-6" />
                                        Download Now
                                    </a>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <h3 className="text-2xl font-bold text-center text-gray-900">{data.formTitle}</h3>
                                    <div className="mt-8 space-y-6">
                                        <div>
                                            <label htmlFor="name" className="sr-only">Full Name</label>
                                            <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} placeholder="Your Name" className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="sr-only">Email Address</label>
                                            <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} placeholder="Your Email Address" className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
                                        </div>
                                        <button type="submit" className="w-full flex justify-center items-center gap-x-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-brand-yellow hover:bg-brand-yellow-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-yellow text-brand-blue-dark transition-colors">
                                            <DocumentArrowDown className="h-6 w-6" />
                                            Send My Guide
                                        </button>
                                    </div>
                                    <p className="mt-4 text-center text-xs text-gray-500">We respect your privacy. No spam.</p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </>
    );
};

export default LeadMagnetPage;