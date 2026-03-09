type ApartmentItem = {
    id: number;
    image: string;
    title: string;
    info: string[];
    price: string;
  };
  
  type Props = {
    item: ApartmentItem;
  };
  
  export default function SimilarCard({ item }: Props) {
    return (
      <article className="border border-[#d9d9d9] bg-[#f7f7f7] p-4 md:p-5">
        <div className="mb-5 flex min-h-[150px] items-center justify-center bg-white">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[120px] w-full object-contain"
          />
        </div>
  
        <h3 className="mb-3 text-sm font-medium uppercase text-[#222]">
          {item.title}
        </h3>
  
        <div className="mb-4 space-y-1 text-sm text-[#666]">
          {item.info.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
  
        <p className="text-sm text-[#333]">{item.price}</p>
      </article>
    );
  }