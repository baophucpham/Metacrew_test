import ApartmentHero from "./components/sections/ApartmentHero";
import ApartmentPlan from "./components/sections/ApartmentPlan";
import SimilarApartments from "./components/sections/SimilarApartments";

import heroImage from "./assets/hero.png";
import mainPlanImage from "./assets/plan-main.png";
import sidePlanImage from "./assets/plan-side.png";
import PageContainer from "./components/layout/PageContainer";
import ApartmentFrame from "./components/layout/ApartmentFrame";

const similarApartments = [
  {
    id: 1,
    image: "/src/assets/plan-1.png",
    title: "АПАРТАМЕНТ №01",
    info: ["7 дом, 1 этаж", "2 спальни", "92,5 м²"],
    price: "Цена по запросу",
  },
  {
    id: 2,
    image: "/src/assets/plan-2.png",
    title: "Апартамент №7",
    info: ["7 дом, 5 этаж", "2 спальни", "91,7 м²"],
    price: "Цена по запросу",
  },
];
function App() {
  return (
    <main className="flex h-screen items-center justify-center overflow-hidden bg-[#efefef] p-4">
      <PageContainer className="h-full">
        <ApartmentFrame>
          <div className="scroll-hidden h-full overflow-y-auto">
            <ApartmentHero image={heroImage} />
            <ApartmentPlan image={mainPlanImage} sideImage={sidePlanImage} />
            <SimilarApartments items={similarApartments} />
          </div>
        </ApartmentFrame>
      </PageContainer>
    </main>
  );
}

export default App;
