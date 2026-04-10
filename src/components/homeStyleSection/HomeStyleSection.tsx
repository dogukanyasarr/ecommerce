import CasualImg from '../../assets/images/casual.png';
import FormalImg from '../../assets/images/formal.png';
import PartyImg from '../../assets/images/party.png';
import GymImg from '../../assets/images/gym.png';

const HomeStyleSection = () => {
  const styles = [
    { title: "Casual", gridClass: "md:col-span-1", img: CasualImg },
    { title: "Formal", gridClass: "md:col-span-2", img: FormalImg},
    { title: "Party", gridClass: "md:col-span-2", img: PartyImg},
    { title: "Gym", gridClass: "md:col-span-1", img: GymImg},
  ];

  return (
    <section className="max-w-screen-xl mx-auto px-4 py-12">
      <div className="bg-[#F0F0F0] rounded-[40px] p-8 md:p-16">
        <h2 className="text-3xl md:text-5xl font-black text-center mb-12 uppercase tracking-tighter">
          BROWSE BY DRESS STYLE
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {styles.map((style, index) => (
            <div 
              key={index} 
              className={`relative h-[250px] md:h-[289px] bg-white rounded-[20px] overflow-hidden group cursor-pointer ${style.gridClass}`}
            >
              <span className="absolute top-6 left-8 text-2xl md:text-3xl font-bold z-10">
                {style.title}
              </span>

              <div className="w-full h-full bg-gray-200 flex items-center justify-center italic text-gray-400 group-hover:bg-gray-300 transition-colors duration-300">
                <img
              src={style.img}
              alt={style.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeStyleSection;