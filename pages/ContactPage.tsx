import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Phone, Mail, MapPin } from '../components/icons';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: 'Repair',
        message: ''
    });
    const [formStatus, setFormStatus] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('Sending...');
        // In a real app, you would handle form submission here (e.g., API call)
        console.log('Form data:', formData);
        setTimeout(() => {
            setFormStatus('Your message has been sent successfully!');
            setFormData({ name: '', email: '', phone: '', service: 'Repair', message: '' });
        }, 1500);
    };

    const metaDescription = "Contact Cape Town HVAC Services for expert air conditioning and heating solutions. Request a quote, ask a question, or get in touch for fast service.";
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Cape Town HVAC Services",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Cape Town",
        "addressRegion": "Western Cape",
        "addressCountry": "ZA"
      },
      "telephone": "+27829876543",
      "email": "info@capetownhvac.co.za",
      "url": window.location.href
    };
    return (
      <>
        <Helmet>
          <title>Contact Cape Town HVAC Services</title>
          <meta name="description" content={metaDescription} />
          <meta name="keywords" content="contact, hvac, air conditioning, quote, cape town, heating" />
          <link rel="canonical" href={window.location.href} />
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        </Helmet>
        <div className="bg-white py-24 sm:py-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Get In Touch</h1>
                    <p className="mt-4 text-lg leading-8 text-gray-600">We're here to help. Reach out to us for quotes, questions, or emergency service.</p>
                </div>
                
                <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="space-y-8">
                         <div className="flex items-start">
                            <div className="flex-shrink-0 h-14 w-14 bg-red-100 text-brand-red rounded-lg flex items-center justify-center">
                                <Phone className="h-7 w-7" />
                            </div>
                            <div className="ml-4">
                                <h3 className="text-lg font-semibold text-gray-900">Emergency Hotline (24/7)</h3>
                                <p className="text-gray-600">For immediate assistance, call us now.</p>
                                <a href="tel:0829876543" className="text-xl text-brand-red hover:text-brand-red-dark font-bold">082 987 6543</a>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="flex-shrink-0 h-14 w-14 bg-blue-100 text-brand-blue rounded-lg flex items-center justify-center">
                                <Phone className="h-7 w-7" />
                            </div>
                            <div className="ml-4">
                                <h3 className="text-lg font-semibold text-gray-900">General Enquiries</h3>
                                 <p className="text-gray-600">For quotes, scheduling, and questions.</p>
                                <a href="tel:0871234567" className="text-xl text-brand-blue hover:text-brand-blue-dark font-bold">087 123 4567</a>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="flex-shrink-0 h-14 w-14 bg-blue-100 text-brand-blue rounded-lg flex items-center justify-center">
                                <Mail className="h-7 w-7" />
                            </div>
                            <div className="ml-4">
                                <h3 className="text-lg font-semibold text-gray-900">Email Us</h3>
                                <p className="text-gray-600">We'll respond within one business day.</p>
                                <a href="mailto:contact@capetownhvac.co.za" className="text-brand-blue hover:text-brand-blue-dark">contact@capetownhvac.co.za</a>
                            </div>
                        </div>
                         <div className="flex items-start">
                            <div className="flex-shrink-0 h-14 w-14 bg-blue-100 text-brand-blue rounded-lg flex items-center justify-center">
                                <MapPin className="h-7 w-7" />
                            </div>
                            <div className="ml-4">
                                <h3 className="text-lg font-semibold text-gray-900">Service Area</h3>
                                <p className="text-gray-600">We proudly serve all of Cape Town and surrounding suburbs.</p>
                            </div>
                        </div>
                    </div>
                    {/* Contact Form */}
                    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
                        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Send Us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="sr-only">Full Name</label>
                                <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} placeholder="Full Name" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
                            </div>
                            <div>
                                <label htmlFor="email" className="sr-only">Email Address</label>
                                <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} placeholder="Email Address" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
                            </div>
                            <div>
                                <label htmlFor="phone" className="sr-only">Phone Number</label>
                                <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number (Optional)" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
                            </div>
                             <div>
                                <label htmlFor="service" className="sr-only">Service Required</label>
                                <select id="service" name="service" value={formData.service} onChange={handleChange} className="mt-1 block w-full px-4 py-3 border border-gray-300 bg-white rounded-lg shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue">
                                    <option>Repair</option>
                                    <option>Installation</option>
                                    <option>Maintenance</option>
                                    <option>Quote</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="message" className="sr-only">Message</label>
                                <textarea id="message" name="message" rows={4} required value={formData.message} onChange={handleChange} placeholder="How can we help?" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue"></textarea>
                            </div>
                            <div>
                                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-brand-blue hover:bg-brand-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors">
                                    Send Message
                                </button>
                            </div>
                             {formStatus && <p className="text-center text-green-600">{formStatus}</p>}
                        </form>
                    </div>
                </div>

                 {/* Map Section */}
                <div className="mt-24">
                    <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Our Extensive Service Area</h2>
                    <p className="text-center mt-4 text-lg leading-8 text-gray-600">From the City Bowl to the Northern Suburbs, and from the Atlantic Seaboard to the Southern Suburbs, we've got Cape Town covered.</p>
                    <div className="mt-8 h-96 w-full bg-gray-300 rounded-2xl overflow-hidden shadow-xl">
                       <img src="/images/ai-generated-8110911_1920.jpg" alt="Map of Cape Town service area" className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>
        </div>
      </>
    );
};

export default ContactPage;