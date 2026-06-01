"use client";

import { useEffect } from "react";
import { Header } from "@/components/header";
import { StructuredData } from "@/components/structured-data";
import { useApp } from "@/contexts/app-providers";
import { hexToRgbTriplet } from "@/lib/theme";
import type { ClinicConfig } from "@/types/clinic";
import { AboutSection } from "@/sections/about-section";
import { AppointmentSection } from "@/sections/appointment-section";
import { ContactSection } from "@/sections/contact-section";
import { DoctorSection } from "@/sections/doctor-section";
import { FaqSection } from "@/sections/faq-section";
import { Footer } from "@/sections/footer";
import { GallerySection } from "@/sections/gallery-section";
import { HeroSection } from "@/sections/hero-section";
import { ServicesSection } from "@/sections/services-section";
import { StatsSection } from "@/sections/stats-section";
import { TestimonialsSection } from "@/sections/testimonials-section";
import { WhatsAppButton } from "@/sections/whatsapp-button";
import { WhyChooseUsSection } from "@/sections/why-choose-us-section";

export function LandingPage({ clinic }: { clinic: ClinicConfig }) {
  const { locale } = useApp();

  useEffect(() => {
    document.documentElement.style.setProperty("--primary", hexToRgbTriplet(clinic.themeColors.primary));
    document.documentElement.style.setProperty("--secondary", hexToRgbTriplet(clinic.themeColors.secondary));
    document.documentElement.style.setProperty("--accent", hexToRgbTriplet(clinic.themeColors.accent));
  }, [clinic.themeColors]);

  return (
    <>
      <StructuredData clinic={clinic} locale={locale} />
      <Header clinic={clinic} />
      <main>
        <HeroSection clinic={clinic} />
        <StatsSection clinic={clinic} />
        <AboutSection clinic={clinic} />
        <ServicesSection clinic={clinic} />
        <WhyChooseUsSection clinic={clinic} />
        <DoctorSection clinic={clinic} />
        <GallerySection clinic={clinic} />
        <TestimonialsSection clinic={clinic} />
        <FaqSection clinic={clinic} />
        <ContactSection clinic={clinic} />
        <AppointmentSection clinic={clinic} />
      </main>
      <WhatsAppButton clinic={clinic} />
      <Footer clinic={clinic} />
    </>
  );
}
