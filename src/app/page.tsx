import { EnquiryCTA } from "@/components/ui";
import { Hero } from "@/components/home/Hero";
import { PipelineJourney } from "@/components/home/PipelineJourney";
import { Intro } from "@/components/home/Intro";
import { ServicesList } from "@/components/home/ServicesList";
import { Highlights } from "@/components/home/Highlights";
import { IndustriesStrip } from "@/components/home/IndustriesStrip";

/*
 * HOME PAGE SECTIONS
 * Each section is its own file in src/components/home/.
 * Comment a line out to hide that section, uncomment it to show it again.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <PipelineJourney />
      <Intro />
      <ServicesList />
      <Highlights />
      <IndustriesStrip />
      <EnquiryCTA />
    </>
  );
}
