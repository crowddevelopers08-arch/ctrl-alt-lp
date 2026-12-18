import AboutUs from "@/components/deaddiction/AboutUs";
import ConditionsTreat from "@/components/deaddiction/ConditionsTreat";
import HeroSection from "@/components/deaddiction/HeroSection";
import ScrollAnimations from "@/components/ScrollAnimations";
import StorySection from "@/components/deaddiction/storysection";
import SpecialitySupport from "@/components/deaddiction/SpecialitySupport";
import ProcessSteps from "@/components/deaddiction/ProcessSteps";
import RecoveryEnvironment from "@/components/deaddiction/RecoveryEnvironment";
import DeaddictionContactFaq from "@/components/deaddiction/DeaddictionContactFaq";
import Footer from "@/components/deaddiction/Footer";

export default function DeaddictionPage() {
  return (
    <main data-deaddiction>
      <ScrollAnimations />
      <HeroSection />
      <ConditionsTreat />
      <AboutUs />
      <StorySection />
      <ProcessSteps />
      <SpecialitySupport />
      <RecoveryEnvironment />
      <DeaddictionContactFaq />
      <Footer />
    </main>
  );
}
