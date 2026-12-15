"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import WorkSection from "@/components/WorkSection";
import PartnerSection from "@/components/PartnerSection";
import ProcessSection from "@/components/ProcessSection";
import AboutSection from "@/components/AboutSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import QrModal from "@/components/QrModal";
import { SERVICES } from "@/data/site";

export default function HomePage() {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].title
  );
  const [enquiryMode, setEnquiryMode] = useState<
    "Project Inquiry" | "Agency Partner"
  >("Project Inquiry");
  const [qrOpen, setQrOpen] = useState(false);

  return (
    <div className="min-h-screen bg-obsidian-950 text-zinc-100">
      <Navbar onOpenQr={() => setQrOpen(true)} />
      <main>
        <Hero />
        <ServicesSection onSelectService={setSelectedService} />
        <WorkSection />
        <PartnerSection
          onSelectAgencyMode={() => setEnquiryMode("Agency Partner")}
        />
        <ProcessSection />
        <AboutSection onOpenQr={() => setQrOpen(true)} />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          enquiryMode={enquiryMode}
          onChangeMode={setEnquiryMode}
          onOpenQr={() => setQrOpen(true)}
        />
      </main>
      <Footer />
      <QrModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
}
