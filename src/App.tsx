import Hero from "./components/Hero";
import DualNicheShowcase from "./components/DualNicheShowcase";
import BrandManifesto from "./components/BrandManifesto";
import Testimonials from "./components/Testimonials";
import ProcessTimeline from "./components/ProcessTimeline";
import FinalCTA from "./components/FinalCTA";
import PageMeta from "./components/PageMeta";
import SchemaJsonLd from "./components/SchemaJsonLd";
import {
  serviceSchema,
  reviewSchema,
} from "./lib/schema";

function App() {
  return (
    <>
      <PageMeta
        title="Boudoir & Wedding Photographer — Effingham, IL"
        description="Luxury boudoir and wedding photography in Effingham and across central Illinois. Helping women see the beauty that is in themselves again. Sessions begin at $1,499."
        path="/"
      />
      <SchemaJsonLd id="home-services" data={[serviceSchema("boudoir"), serviceSchema("wedding")]} />
      <SchemaJsonLd id="home-reviews" data={reviewSchema()} />

      <Hero />
      <DualNicheShowcase />
      <BrandManifesto />
      <Testimonials />
      <ProcessTimeline />
      <FinalCTA />
    </>
  );
}

export default App;
