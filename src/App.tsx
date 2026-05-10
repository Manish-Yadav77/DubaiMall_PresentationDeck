import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { ScrollToTop } from "@/components/ScrollToTop";
import { MainExperience } from "@/components/MainExperience";
import { EventsPage } from "@/pages/EventsPage";
import { LeasingPage } from "@/pages/LeasingPage";
import { SponsorshipPage } from "@/pages/SponsorshipPage";
import { VenuesPage } from "@/pages/VenuesPage";

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <ScrollToTop />
        <div className="min-h-screen bg-bg-primary text-white">
          <Routes>
            <Route path="/" element={<MainExperience />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/leasing" element={<LeasingPage />} />
            <Route path="/sponsorship" element={<SponsorshipPage />} />
            <Route path="/venues" element={<VenuesPage />} />
          </Routes>
        </div>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}
