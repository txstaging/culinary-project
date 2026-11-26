import Hero from "@/components/sections/Hero";
import AboutIgcat from "@/components/sections/AboutIgcat";
import Vision from "@/components/sections/Vision";
import WhyGastronomy from "@/components/sections/WhyGastronomy";
import Standards from "@/components/sections/Standards";
import StakeholdersWorkshop from "@/components/sections/StakeholdersWorkshop";
import ExecutiveCommittee from "@/components/sections/ExecutiveCommittee";
import ProjectGovernance from "@/components/sections/ProjectGovernance";
import Partners from "@/components/sections/Partners";
import NominationFile from "@/components/sections/NominationFile";
import JourneyInvitation from "@/components/sections/JourneyInvitation";
import JuryVisit from "@/components/sections/JuryVisit";
import WorldFoodGift from "@/components/sections/WorldFoodGift";
import TaifRoseGift from "@/components/sections/TaifRoseGift";
import FeedingPlanetInitiatives from "@/components/sections/FeedingPlanetInitiatives";
import JoinJourney from "@/components/sections/JoinJourney";
import SiteFooter from "@/components/SiteFooter";
import DetailOverlay from "@/components/DetailOverlay";
import RevealAnimations from "@/components/RevealAnimations";
import BackToTop from "@/components/BackToTop";
import "./home.css";
import "./home-v10.css";
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIgcat />
      <Vision />
      <Standards />
      <WhyGastronomy />
      <JourneyInvitation />
      <StakeholdersWorkshop />
      <NominationFile />
      <JuryVisit />
      <WorldFoodGift />
      <TaifRoseGift />
      <ExecutiveCommittee />
      <ProjectGovernance />
      <Partners />
      <FeedingPlanetInitiatives />
      <JoinJourney />
      <SiteFooter />
      <DetailOverlay />
      <RevealAnimations />
      <BackToTop />
    </>
  );
}
