"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import Nav from "@/components/Nav";
import HeroSection from "@/components/HeroSection";
import MarqueeSection from "@/components/MarqueeSection";
import MessageSection from "@/components/MessageSection";
import ImageGallery from "@/components/ImageGallery";
import TrackSection from "@/components/TrackSection";
import HelmetHallOfFame from "@/components/HelmetHallOfFame";
import StoreSection from "@/components/StoreSection";
import PartnersSection from "@/components/PartnersSection";
import SocialSection from "@/components/SocialSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Nav />
      <main>
        <HeroSection />
        <MarqueeSection />
        <MessageSection />
        <ImageGallery />
        <TrackSection />
        <HelmetHallOfFame />
        <StoreSection />
        <PartnersSection />
        <SocialSection />
      </main>
      <FooterSection />
    </>
  );
}
