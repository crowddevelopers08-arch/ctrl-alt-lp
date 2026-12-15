import HeroSection from "@/components/pain-management/herosection";
import StorySection from "@/components/pain-management/storysection";
import ConsultationMosaic from "@/components/pain-management/consultationmosaic";
import RecoveryServices from "@/components/pain-management/recoveryservices";
import ConsultationEnquiry from "@/components/pain-management/consultationenquiry";
import PainFaq from "@/components/pain-management/painfaq";
import PainBookingSection from "@/components/pain-management/bookingsection";
import ConditionsTreat from "@/components/pain-management/ConditionsTreat";
import WeightManagementProgramme from "@/components/pain-management/WeightManagementProgramme";
import Footer from "@/components/pain-management/Footer";
import ScrollAnimations from "@/components/ScrollAnimations";

export default function PainManagementPage() {
  return (
    <main data-pain-management>
      <ScrollAnimations />
      <HeroSection />
      <PainBookingSection />
      <StorySection />
      <ConsultationMosaic />
      <ConditionsTreat />
      <WeightManagementProgramme />
      <RecoveryServices />
      <ConsultationEnquiry />
      <PainFaq />
      <Footer />
    </main>
  );
}
