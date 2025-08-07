
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import EmergencyPage from './pages/EmergencyPage';
import ContactPage from './pages/ContactPage';
import SuburbPage from './pages/SuburbPage';
import NotFoundPage from './pages/NotFoundPage';
import ServicePage from './pages/ServicePage';
import ProblemPage from './pages/ProblemPage';
import LeadMagnetPage from './pages/LeadMagnetPage';
import AIAssistantPage from './pages/AIAssistantPage';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/emergency-hvac-repair-cape-town" element={<EmergencyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/ai-assistant" element={<AIAssistantPage />} />
          
          {/* Phase 1: Suburb Pages */}
          <Route path="/aircon-repair-constantia" element={<Navigate to="/suburbs/constantia" replace />} />
          <Route path="/hvac-services-camps-bay" element={<Navigate to="/suburbs/camps-bay" replace />} />
          <Route path="/air-conditioning-clifton" element={<Navigate to="/suburbs/camps-bay" replace />} /> {/* Redirect Clifton to Camps Bay */}
          <Route path="/aircon-maintenance-bishopscourt" element={<Navigate to="/suburbs/bishopscourt" replace />} />
          
          {/* Business Districts */}
          <Route path="/commercial-hvac-v-and-a-waterfront" element={<Navigate to="/suburbs/va-waterfront" replace />} />
          <Route path="/office-aircon-cape-town-cbd" element={<Navigate to="/suburbs/cape-town-cbd" replace />} />
          <Route path="/hvac-services-century-city" element={<Navigate to="/suburbs/century-city" replace />} />
          <Route path="/aircon-repair-sandton-cape-town" element={<Navigate to="/suburbs/sandton-ct" replace />} />

          {/* High-Density Residential */}
          <Route path="/aircon-services-sea-point" element={<Navigate to="/suburbs/sea-point" replace />} />
          <Route path="/hvac-repair-green-point" element={<Navigate to="/suburbs/green-point" replace />} />
          <Route path="/air-conditioning-woodstock" element={<Navigate to="/suburbs/woodstock" replace />} />
          <Route path="/aircon-maintenance-observatory" element={<Navigate to="/suburbs/observatory" replace />} />

          {/* Northern Suburbs */}
          <Route path="/aircon-repair-durbanville" element={<Navigate to="/suburbs/durbanville" replace />} />
          <Route path="/hvac-services-bellville" element={<Navigate to="/suburbs/bellville" replace />} />
          <Route path="/air-conditioning-parow" element={<Navigate to="/suburbs/parow" replace />} />

          {/* Southern Suburbs */}
          <Route path="/aircon-services-claremont" element={<Navigate to="/suburbs/claremont" replace />} />
          <Route path="/hvac-repair-rondebosch" element={<Navigate to="/suburbs/rondebosch" replace />} />
          <Route path="/air-conditioning-wynberg" element={<Navigate to="/suburbs/wynberg" replace />} />

          {/* Phase 2: Commercial Service Pages */}
          <Route path="/commercial-hvac-maintenance-cape-town" element={<Navigate to="/services/commercial-maintenance" replace />} />
          <Route path="/hotel-hvac-services-cape-town" element={<Navigate to="/services/hotel-hvac" replace />} />
          <Route path="/office-building-hvac-cape-town" element={<Navigate to="/services/office-hvac" replace />} />
          <Route path="/restaurant-hvac-cape-town" element={<Navigate to="/services/restaurant-hvac" replace />} />
          <Route path="/retail-store-aircon-cape-town" element={<Navigate to="/services/retail-hvac" replace />} />

          {/* Phase 3: Service-Specific Pages */}
          <Route path="/air-conditioning-installation-cape-town" element={<Navigate to="/services/aircon-installation" replace />} />
          <Route path="/commercial-hvac-installation" element={<Navigate to="/services/aircon-installation" replace />} />
          <Route path="/residential-aircon-installation" element={<Navigate to="/services/aircon-installation" replace />} />
          
          <Route path="/aircon-service-cape-town" element={<Navigate to="/services/aircon-service" replace />} />
          <Route path="/hvac-maintenance-contracts" element={<Navigate to="/services/commercial-maintenance" replace />} />
          <Route path="/air-conditioning-cleaning-service" element={<Navigate to="/services/aircon-service" replace />} />

          <Route path="/aircon-repair-cape-town" element={<Navigate to="/services/aircon-repair" replace />} />
          <Route path="/hvac-system-troubleshooting" element={<Navigate to="/services/aircon-repair" replace />} />
          <Route path="/air-conditioning-fault-diagnosis" element={<Navigate to="/services/aircon-repair" replace />} />

          {/* Phase 3: Problem-Specific & Seasonal Pages */}
          <Route path="/aircon-not-cooling-cape-town" element={<Navigate to="/problems/not-cooling" replace />} />
          <Route path="/noisy-air-conditioner-repair" element={<Navigate to="/problems/noisy" replace />} />
          <Route path="/aircon-water-leak-repair" element={<Navigate to="/problems/water-leak" replace />} />
          <Route path="/air-conditioning-smell-problems" element={<Navigate to="/problems/smell" replace />} />
          <Route path="/aircon-remote-not-working" element={<Navigate to="/problems/remote" replace />} />
          <Route path="/summer-aircon-preparation-cape-town" element={<Navigate to="/problems/summer-prep" replace />} />
          <Route path="/winter-heating-maintenance" element={<Navigate to="/problems/winter-heating" replace />} />
          <Route path="/load-shedding-aircon-solutions" element={<Navigate to="/problems/load-shedding" replace />} />
          <Route path="/backup-cooling-systems-cape-town" element={<Navigate to="/problems/backup-power" replace />} />
          <Route path="/aircon-surge-protection-installation" element={<Navigate to="/problems/surge-protection" replace />} />

          {/* Lead Magnet Pages */}
          <Route path="/free-aircon-maintenance-checklist" element={<Navigate to="/guides/maintenance-checklist" replace />} />
          <Route path="/hvac-energy-saving-guide-cape-town" element={<Navigate to="/guides/energy-saving-guide" replace />} />
          <Route path="/aircon-troubleshooting-guide" element={<Navigate to="/guides/troubleshooting-guide" replace />} />
          
          {/* Dynamic route handlers */}
          <Route path="/suburbs/:suburbSlug" element={<SuburbPage />} />
          <Route path="/services/:serviceSlug" element={<ServicePage />} />
          <Route path="/problems/:problemSlug" element={<ProblemPage />} />
          <Route path="/guides/:guideSlug" element={<LeadMagnetPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Analytics />
    </HashRouter>
  );
}

export default App;
