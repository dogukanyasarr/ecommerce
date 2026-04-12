import logo1 from "../../assets/images/versace.png";
import logo2 from "../../assets/images/zara.png";
import logo3 from "../../assets/images/gucci.png";
import logo4 from "../../assets/images/prada.png";
import logo5 from "../../assets/images/calvin-klein.png";

const BRAND_DATA = [
  { id: 1, src: logo1, alt: 'Versace', hMob: 'h-[22px]', hDesk: 'md:h-[32px]' },
  { id: 2, src: logo2, alt: 'Zara', hMob: 'h-[25px]', hDesk: 'md:h-[36px]' },
  { id: 3, src: logo3, alt: 'Gucci', hMob: 'h-[24px]', hDesk: 'md:h-[34px]' },
  { id: 4, src: logo4, alt: 'Prada', hMob: 'h-[20px]', hDesk: 'md:h-[30px]' },
  { id: 5, src: logo5, alt: 'Calvin Klein', hMob: 'h-[21px]', hDesk: 'md:h-[31px]' },
];

const BrandLogos = () => {
  return (
    <div className="w-full bg-black py-10 md:py-12 border-none">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap md:grid md:grid-cols-5 items-center justify-center md:justify-items-center gap-x-8 gap-y-6 md:gap-y-0">
          {BRAND_DATA.map((brand) => (
            <div 
              key={brand.id} 
              className="flex justify-center px-2 md:px-0"
            >
              <img
                src={brand.src}
                alt={brand.alt}
                className={`${brand.hMob} ${brand.hDesk} w-auto object-contain brightness-0 invert opacity-100`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrandLogos;