import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { ProblemPageData } from '../types';
import NotFoundPage from './NotFoundPage';
import { Phone, Sun, Snowflake, Zap, Wrench, Droplet, VolumeOff, Wind, ShieldCheck, InformationCircleIcon, ExclamationTriangle } from '../components/icons';


const problemPages: Record<string, ProblemPageData> = {
    'not-cooling': {
        name: "Aircon Not Cooling",
        title: "Why Is My Aircon Not Cooling? Cape Town Repair Experts",
        keywords: "aircon not cooling cape town, ac not blowing cold air, hvac repair",
        heroImage: "/images/ai-generated-8110911_1920.jpg",
        intro: "It's one of the most frustrating problems: your air conditioner is running, but the air coming out isn't cold. You're in the right place. Our expert technicians can diagnose and fix the issue fast, restoring comfort to your home or office.",
        sections: [
            {
                title: "Common Symptoms",
                icon: <ExclamationTriangle className="h-6 w-6 text-red-500 mr-3" />,
                points: ["Unit blows warm or lukewarm air.", "Weak or no airflow from the vents.", "The system runs constantly but never cools the room.", "Ice or frost is visible on the refrigerant lines or outdoor unit."]
            },
            {
                title: "Potential Causes",
                icon: <InformationCircleIcon className="h-6 w-6 text-blue-500 mr-3" />,
                points: ["Dirty air filters restricting airflow.", "Low refrigerant levels due to a leak.", "A failing compressor or capacitor.", "Thermostat settings are incorrect or the thermostat is faulty."]
            }
        ],
        solution: {
            title: "Our Expert Solution",
            text: "Our technicians perform a comprehensive diagnostic to find the exact cause. Whether it's a simple filter clean, a refrigerant recharge (after fixing the leak), or replacing a faulty part, we provide a clear, upfront quote before any work begins. We'll get your AC blowing cold again, guaranteed."
        }
    },
    'noisy': {
        name: "Noisy Air Conditioner",
        title: "Noisy Air Conditioner Repair in Cape Town",
        keywords: "noisy air conditioner repair, ac making banging noise, hvac buzzing sound",
        heroImage: "/images/ai-generated-8810314_1920.jpg",
        intro: "Banging, clanking, buzzing, or squealing sounds are not normal. A noisy air conditioner is a clear sign that a component is loose, failing, or needs urgent attention. Don't ignore it – call our experts to prevent a small issue from becoming a major breakdown.",
        sections: [
            {
                title: "Types of Noises & Meanings",
                icon: <VolumeOff className="h-6 w-6 text-red-500 mr-3" />,
                points: ["Banging or Clanking: Usually a loose or broken part like a connecting rod or piston pin.", "Squealing: Can indicate issues with the fan motor or a failing belt on older systems.", "Buzzing: Often points to an electrical issue, a failing compressor, or loose parts.", "Rattling: Could be as simple as debris in the unit or a sign of deteriorating parts."]
            },
        ],
        solution: {
            title: "How We Silence the Noise",
            text: "Our technicians are experts at sound diagnostics. We will meticulously inspect your unit to locate the source of the noise. We'll tighten loose components, replace failing parts, and clean any debris to restore your system to quiet operation. Acting fast can save you from a complete system failure."
        }
    },
     'water-leak': {
        name: "Aircon Water Leak",
        title: "Aircon Leaking Water? Stop Leaks Fast in Cape Town",
        keywords: "aircon water leak repair, ac dripping water inside, hvac leak fix",
        heroImage: "/images/air-7032932_1920.jpg",
        intro: "Discovering water dripping from your air conditioner can be alarming. This common issue not only impacts performance but can also cause serious water damage to your walls, ceilings, and floors. We can identify the source of the leak and provide a permanent fix.",
        sections: [
            {
                title: "Common Causes of Leaks",
                icon: <Droplet className="h-6 w-6 text-blue-500 mr-3" />,
                points: ["Clogged Condensate Drain Line: The most common cause, where dust and algae create a blockage.", "Cracked or Damaged Drain Pan: The pan that collects condensation can crack with age.", "Frozen Evaporator Coils: Restricted airflow can cause coils to freeze and overflow the pan when they melt.", "Incorrect Installation: An improperly sloped unit can prevent proper drainage."]
            }
        ],
        solution: {
            title: "Our Leak Repair Process",
            text: "We use specialized tools to safely unclog your condensate line and flush the system to prevent future blockages. If parts like the drain pan or condensate pump are broken, we can replace them quickly. We ensure your system drains correctly, protecting your property from water damage."
        }
    },
    'smell': {
        name: "Bad Smell From Aircon",
        title: "Fix Bad Smells From Your Air Conditioner",
        keywords: "aircon smells musty, ac burning smell, hvac odor removal",
        heroImage: "/images/air-9023085_1920.jpg",
        intro: "A musty, burning, or foul odor from your AC is more than just unpleasant – it's a sign of an underlying problem that could affect your health and your HVAC system's safety. Our technicians can eliminate the smell and its source.",
        sections: [
            {
                title: "What Do Different Smells Mean?",
                icon: <Wind className="h-6 w-6 text-gray-500 mr-3" />,
                points: ["Musty or Moldy Smell ('Dirty Socks Syndrome'): Indicates mold or mildew growth in the unit due to excess moisture.", "Burning Smell: A serious issue that could be an overheated motor or a wiring problem. Turn off the unit immediately.", "Rotten Egg Smell: Could indicate a dead animal trapped in the ductwork or, in rare cases, a natural gas leak near your system."]
            }
        ],
        solution: {
            title: "Eliminating Odors for Good",
            text: "Our solution depends on the cause. For mold and mildew, we perform a deep chemical clean of the coils and drainage system. For electrical smells, we conduct a thorough safety inspection and repair the faulty components. We ensure your system circulates clean, fresh air."
        }
    }
};



const ProblemPage: React.FC = () => {
    const { problemSlug } = useParams<{ problemSlug: string }>();
    
    const data = problemSlug ? problemPages[problemSlug] : undefined;
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [data]);
    
    if (!data) {
        return <NotFoundPage />;
    }

    // SEO: meta description fallback
    const metaDescription = data.intro || 'Common HVAC problems and solutions in Cape Town.';
    // SEO: JSON-LD structured data for FAQPage
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": data.title,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": data.intro
          }
        },
        {
          "@type": "Question",
          "name": `How does Cape Town HVAC Services solve ${data.name}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": data.solution.text
          }
        }
      ]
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
          <div className="relative isolate overflow-hidden pt-14 bg-gray-900">
            <img
              src={data.heroImage}
              alt={`Illustration for ${data.name}`}
              className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent -z-10"></div>
            <div className="max-w-4xl mx-auto py-24 sm:py-32 text-center text-white px-4">
              <p className="text-base font-semibold leading-7 text-brand-yellow">HVAC Problem Solver</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
                {data.title}
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-300 max-w-3xl mx-auto">{data.intro}</p>
            </div>
          </div>
          {/* Content Section */}
          <div className="bg-gray-50 py-24 sm:py-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
              <div className="lg:col-span-2 space-y-12">
                {data.sections.map((section, index) => (
                  <div key={index} className="rounded-2xl bg-white p-8 shadow-lg">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900 flex items-center">
                      {section.icon}
                      <span>{section.title}</span>
                    </h2>
                    <ul className="mt-6 space-y-4">
                      {section.points.map((point, pIndex) => (
                        <li key={pIndex} className="flex items-start">
                          <Wrench className="h-5 w-5 text-brand-yellow mr-3 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {/* Solution Sidebar */}
              <aside className="bg-brand-blue text-white p-8 rounded-2xl shadow-xl self-start sticky top-32">
                <h3 className="text-2xl font-bold flex items-center">
                  <ShieldCheck className="h-8 w-8 text-brand-yellow mr-3" />
                  {data.solution.title}
                </h3>
                <p className="mt-4 text-blue-100">{data.solution.text}</p>
                <Link to="/contact" className="mt-6 w-full block text-center rounded-lg bg-brand-yellow px-4 py-3 text-base font-semibold text-brand-blue-dark shadow-sm hover:bg-brand-yellow-dark transition-colors">
                  Book a Repair
                </Link>
                <Link to="/emergency-hvac-repair-cape-town" className="mt-4 w-full block text-center text-base font-semibold text-white hover:text-brand-yellow transition-colors">
                  Need Urgent Help?
                </Link>
              </aside>
            </div>
          </div>
          {/* Final CTA Section */}
          <section className="bg-white">
            <div className="mx-auto max-w-4xl px-6 py-20 sm:py-24 lg:px-8 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Don't Wait, Get it Fixed Today!
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-gray-600">
                Ignoring an HVAC problem can lead to bigger, more expensive damage. Our team is ready to provide a fast, affordable, and permanent solution.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <a href="tel:0829876543" className="rounded-lg bg-brand-red px-6 py-3 text-lg font-semibold text-white shadow-sm hover:bg-brand-red-dark flex items-center gap-x-2">
                  <Phone className="h-5 w-5" />
                  Call The Experts
                </a>
                <Link to="/contact" className="text-lg font-semibold leading-6 text-gray-900 hover:text-brand-blue">
                  Request a Quote Online <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </>
    );
};

export default ProblemPage;