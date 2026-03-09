type Props = {
    image: string;
  };
  
  export default function ApartmentHero({ image }: Props) {
    return (
      <section>
        <div className="relative h-[360px] w-full sm:h-[420px] md:h-[500px]">
          <img
            src={image}
            alt="Apartment interior"
            className="h-full w-full object-cover"
          />
  
          <div className="absolute inset-0 bg-black/20" />
  
          <div className="absolute left-0 top-0 z-10 flex w-full items-start justify-between p-4 sm:p-6 md:p-8">
            <div className="text-white">
              <div className="text-[22px] font-light tracking-[0.08em] sm:text-[28px] md:text-[34px]">
                ORDYNKA
              </div>
              <div className="text-[9px] uppercase tracking-[0.28em] text-white/80 sm:text-[10px] md:text-xs">
                luxury apartments
              </div>
            </div>
  
            <div className="flex items-center gap-3 md:gap-4">
              <button className="border border-white/70 px-3 py-2 text-[11px] text-white sm:px-4 sm:text-xs md:px-5 md:text-sm">
                Заказать звонок
              </button>
  
              <button
                aria-label="Open menu"
                className="flex h-9 w-9 items-center justify-center text-white md:h-10 md:w-10"
              >
                <span className="text-xl leading-none md:text-2xl">≡</span>
              </button>
            </div>
          </div>
  
          <div className="absolute inset-0 z-10 flex items-center justify-center px-4 text-center">
            <h1 className="text-[36px] font-semibold text-white sm:text-[48px] md:text-[64px]">
              Apartment №2
            </h1>
          </div>
        </div>
  
        <div className="bg-white px-5 py-5 sm:px-6 sm:py-6 md:px-10 md:py-8">
          <button className="mb-5 inline-flex items-center gap-3 text-sm text-[#555] hover:text-black">
            <span className="text-xl">←</span>
            <span>Вернуться назад</span>
          </button>
  
          <div className="grid grid-cols-1 gap-6 text-[#444] md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-sm font-medium text-[#666]">
                Генеральный план
              </h3>
            </div>
  
            <div>
              <p className="text-sm leading-6">
                Лаконичные и элегантные фасады с большими окнами и французскими
                балконами выполнены в современном авторском стиле и гармонично
                вписываются в городской пейзаж в московском небе.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }