import Hero from "@/components/home/Hero/Hero";
import ProductPortfolio from "@/components/home/ProductPortfolio/ProductPortfolio";
import DistributionModel from "@/components/home/DistributionModel/DistributionModel";
import RegionalReach from "@/components/home/RegionalReach/RegionalReach";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProductPortfolio />
      <DistributionModel />
      <RegionalReach />
    </main>
  );
}
