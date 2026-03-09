import SimilarCard from "../ui/SimilarCard";

type ApartmentItem = {
  id: number;
  image: string;
  title: string;
  info: string[];
  price: string;
};

type Props = {
  items: ApartmentItem[];
};

export default function SimilarApartments({ items }: Props) {
  return (
    <section className="pb-16 md:pb-24">
      <div className="mx-auto max-w-[760px]">
        <h2 className="mb-8 text-[28px] font-normal text-[#222] md:mb-10">
          Похожие квартиры
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {items.map((item) => (
            <SimilarCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}