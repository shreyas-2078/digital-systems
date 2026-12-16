import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WorkShowcase from './components/WorkShowcase';
import ProcessAndStack from './components/ProcessAndStack';
import AboutStudio from './components/AboutStudio';
import EngagementAndTestimonials from './components/EngagementAndTestimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { CaseStudyModal, BookingModal } from './components/Modals';

export default function App() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedTopic, setPreselectedTopic] = useState('');

  const jumpToContactWithTopic = (topic) => {
    setPreselectedTopic(topic);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#07090F] text-slate-100">
      <Navbar onOpenBooking={() => setBookingOpen(true)} />

      <main>
        <Hero onOpenBooking={() => setBookingOpen(true)} />
        <Services onSelectService={jumpToContactWithTopic} />
        <WorkShowcase onOpenCaseStudy={setSelectedCaseStudy} />
        <ProcessAndStack />
        <AboutStudio onOpenBooking={() => setBookingOpen(true)} />
        <EngagementAndTestimonials onSelectPlan={jumpToContactWithTopic} />
        <ContactSection preselectedTopic={preselectedTopic} />
      </main>

      <Footer />

      <CaseStudyModal
        study={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onRequestSimilar={jumpToContactWithTopic}
      />

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
