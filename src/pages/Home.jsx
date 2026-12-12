import { useEffect } from "react";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { ReviewsStrip } from "../components/ReviewsStrip";
import { Services } from "../components/Services";
import { Guia } from "../components/Guia";
import { AboutDoctor } from "../components/AboutDoctor";
import { Reviews } from "../components/Reviews";
import { Faq } from "../components/Faq";
import { Location } from "../components/Location";
import { CTA } from "../components/CTA";
import { Footer } from "../components/Footer";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { PromoModal } from "../components/PromoModal";

export function Home() {
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return undefined;
    const el = document.querySelector(hash);
    el?.scrollIntoView();
    return undefined;
  }, []);

  return (
    <>
      <a className="skip" href="#inicio">
        Ir al contenido
      </a>
      <Header />
      <main>
        <Hero />
        <ReviewsStrip />
        <Services />
        <Guia />
        <AboutDoctor />
        <Reviews />
        <Faq />
        <Location />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton showBooking />
      <PromoModal />
    </>
  );
}
