import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MobileStickyBar from "./components/MobileStickyBar";
import WhatsAppButton from "./components/WhatsAppButton";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Machines from "./pages/Machines";
import Industries from "./pages/Industries";
import CaseStudies from "./pages/CaseStudies";
import CityPage from "./pages/CityPage";
import Contact from "./pages/Contact";
import RequestQuote from "./pages/RequestQuote";
import BookConsultation from "./pages/BookConsultation";
import CRMDemo from "./pages/CRMDemo";
import DashboardDemo from "./pages/DashboardDemo";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-background">
        {/* Sticky Navbar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/machines" element={<Machines />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/cities/:cityId" element={<CityPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/request-quote" element={<RequestQuote />} />
            <Route path="/book-consultation" element={<BookConsultation />} />
            <Route path="/crm-demo" element={<CRMDemo />} />
            <Route path="/dashboard-demo" element={<DashboardDemo />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Floating Call to Action items */}
        <WhatsAppButton />
        <MobileStickyBar />
      </div>
    </Router>
  );
}

export default App;
