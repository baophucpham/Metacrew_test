type Props = {
    image: string;
    sideImage: string;
  };
  
  export default function ApartmentPlan({ image, sideImage }: Props) {
    return (
      <section className="py-12 md:py-16">
        <div className="mx-auto w-full max-w-[520px]">
          <div className="flex items-start justify-center gap-6 md:gap-8">
            <img
              src={image}
              alt="Main apartment plan"
              className="w-[220px] object-contain sm:w-[250px] md:w-[310px]"
            />
  
            <img
              src={sideImage}
              alt="Plan details"
              className="mt-3 hidden w-[70px] object-contain md:block lg:w-[88px]"
            />
          </div>
        </div>
      </section>
    );
  }