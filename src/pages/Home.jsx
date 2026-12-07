import React from "react";
import SEO from "../components/common/SEO";
import Hero from "../components/home/Hero";
import DesignEthosStrip from "../components/home/DesignEthosStrip";
import AboutPreview from "../components/home/AboutPreview";
import FeaturedServices from "../components/home/FeaturedServices";
import GalleryPreview from "../components/home/GalleryPreview";
import HomeCTA from "../components/home/HomeCTA";

const Home = () => {
  return (
    <>
      <SEO
        title="Bricksha Interiors and Landscapers | Soulful Space Design Solutions"
        description="Bricksha Interiors and Landscapers in Teghoria, Kolkata — bespoke residential & commercial interiors, architectural landscaping, modular kitchens, and terrace gardens."
        canonicalPath="/"
      />
      <Hero />
      <DesignEthosStrip />
      <AboutPreview />
      <FeaturedServices />
      <GalleryPreview />
      <HomeCTA />
    </>
  );
};

export default Home;
