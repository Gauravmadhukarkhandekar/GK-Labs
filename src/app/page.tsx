"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import ServicesSection from "@/components/ServicesSection";
import WorkSection from "@/components/WorkSection";
import PartnerSection from "@/components/PartnerSection";
import ProcessSection from "@/components/ProcessSection";
import AboutSection from "@/components/AboutSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import QrModal from "@/components/QrModal";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import SvgDivider from "@/components/SvgDivider";
import BackToTopRing from "@/components/BackToTopRing";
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
    <div className="relative min-h-screen bg-obsidian-950 text-zinc-100">
      {/* Subtle matte SVG film-grain luxury finish */}
      <div
        className="film-grain pointer-events-none fixed inset-0 z-30"
        aria-hidden="true"
      />
      <ScrollProgressBar />
      <Navbar onOpenQr={() => setQrOpen(true)} />
      <main>
        <Hero />
        <TechMarquee />
        <ServicesSection onSelectService={setSelectedService} />
        <SvgDivider />
        <WorkSection />
        <SvgDivider />
        <PartnerSection
          onSelectAgencyMode={() => setEnquiryMode("Agency Partner")}
        />
        <SvgDivider />
        <ProcessSection />
        <SvgDivider />
        <AboutSection onOpenQr={() => setQrOpen(true)} />
        <SvgDivider />
        <FaqSection />
        <SvgDivider />
        <ContactSection
          selectedService={selectedService}
          enquiryMode={enquiryMode}
          onChangeMode={setEnquiryMode}
          onOpenQr={() => setQrOpen(true)}
        />
      </main>
      <Footer />
      <BackToTopRing />
      <QrModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
}
