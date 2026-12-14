import Hero from "@/components/home/Hero/Hero";
import ProductPortfolio from "@/components/home/ProductPortfolio/ProductPortfolio";
import DistributionModel from "@/components/home/DistributionModel/DistributionModel";
import RegionalReach from "@/components/home/RegionalReach/RegionalReach";
import PartnerPrograms from "@/components/home/PartnerPrograms/PartnerPrograms";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProductPortfolio />
      <DistributionModel />
      <RegionalReach />
      <PartnerPrograms />
    </main>
  );
}
