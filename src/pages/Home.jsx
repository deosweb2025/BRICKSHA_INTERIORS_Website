import React from "react";
import SEO from "../components/common/SEO";
import Hero from "../components/home/Hero";
import DesignEthosStrip from "../components/home/DesignEthosStrip";
import AboutPreview from "../components/home/AboutPreview";
import CharuKalyanSection from "../components/home/CharuKalyanSection";
import FeaturedServices from "../components/home/FeaturedServices";
import GalleryPreview from "../components/home/GalleryPreview";
import HomeCTA from "../components/home/HomeCTA";
import CraftResponsibility from "../components/home/CraftResponsibility";
import ProjectFilms from "../components/home/ProjectFilms";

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
      <CraftResponsibility />
      <CharuKalyanSection />
      <FeaturedServices />
      <ProjectFilms />
      <GalleryPreview />
      <HomeCTA />
    </>
  );
};

export default Home;
