
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Thermometer } from '../components/icons';
import { ThermometerSun } from 'lucide-react';


const NotFoundPage: React.FC = () => {
  const metaDescription = "404 Not Found - Cape Town HVAC Services. The page you are looking for does not exist.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "404 Not Found",
    "description": metaDescription,
    "url": window.location.href
  };
  return (
    <>
      <Helmet>
        <title>404 Not Found | Cape Town HVAC Services</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={window.location.href} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 py-16">
          <div className="w-20 h-20 bg-brand-blue rounded-full flex items-center justify-center mb-6">
              <ThermometerSun className="w-10 h-10 text-white" />
          </div>
          <p className="text-2xl font-semibold text-brand-blue">404</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-2">Page Not Found</h1>
          <p className="text-gray-600 mt-4 max-w-md">
              Oops! The page you are looking for does not exist. It might have been moved or deleted.
          </p>
          <Link
              to="/"
              className="mt-8 inline-block rounded-lg bg-brand-blue px-8 py-4 text-lg font-semibold text-white shadow-sm hover:bg-brand-blue-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue transition-colors"
          >
              Go Back Home
          </Link>
      </div>
    </>
  );
};

export default NotFoundPage;
