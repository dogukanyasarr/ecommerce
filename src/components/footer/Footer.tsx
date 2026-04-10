import { Mail } from 'lucide-react';
import {
  SiX,
  SiFacebook,
  SiInstagram,
  SiGithub
} from 'react-icons/si';
import {
  FaCcVisa, 
  FaCcMastercard, 
  FaCcPaypal, 
  FaCcApplePay, 
  FaGooglePay
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="relative bg-[#F0F0F0] pt-10 pb-10 mt-24 md:mt-32">
      {/* Siyah element */}
      <div className="max-w-screen-xl mx-auto px-4 absolute left-0 right-0 -top-20 md:-top-24">
        <div className="bg-black rounded-[20px] px-6 py-8 md:px-16 md:py-9 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
          <h2 className="text-white text-3xl md:text-4xl font-black leading-tight max-w-[550px]">
            STAY UPTO DATE ABOUT <br />OUR LATEST OFFERS
          </h2>

          <div className="flex flex-col gap-3 w-full md:w-[350px]">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full py-3 px-12 rounded-full bg-white text-black outline-none placeholder:text-gray-400 text-sm md:text-base"
              />
            </div>
            <button className="w-full py-3 rounded-full bg-white text-black font-bold hover:bg-gray-100 transition-colors text-sm md:text-base">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-screen-xl mx-auto px-4 mt-32 md:mt-24">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12 pt-4">

          <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
            <h1 className="text-3xl font-black uppercase tracking-tighter">SHOP.CO</h1>
            <p className="text-gray-600 text-sm leading-relaxed max-w-[280px]">
              We have clothes that suits your style and which you're proud to wear. From women to men.
            </p>
            <div className="flex gap-3">
              <SocialIcon icon={<SiX size={14} />} />
              <SocialIcon icon={<SiFacebook size={14} />} isDark />
              <SocialIcon icon={<SiInstagram size={14} />} />
              <SocialIcon icon={<SiGithub size={14} />} />
            </div>
          </div>

          <FooterColumn title="COMPANY" items={['About', 'Features', 'Works', 'Career']} />
          <FooterColumn title="HELP" items={['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy']} />
          <FooterColumn title="FAQ" items={['Account', 'Manage Deliveries', 'Orders', 'Payments']} />
          <FooterColumn title="RESOURCES" items={['Free eBooks', 'Development Tutorial', 'How to - Blog', 'Youtube Playlist']} />
        </div>

        <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            Shop.co © 2000-2023, All Rights Reserved
          </p>

          <div className="flex gap-2 items-center">
            <PaymentIcon icon={<FaCcVisa size={32} color="#1A1F71" />} />
            <PaymentIcon icon={<FaCcMastercard size={32} color="#EB001B" />} /> 
            <PaymentIcon icon={<FaCcPaypal size={32} color="#003087" />} /> 
            <PaymentIcon icon={<FaCcApplePay size={32} color="#000000" />} />
            <PaymentIcon icon={<FaGooglePay size={32} color="#4285F4" />} />
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterColumn = ({ title, items }: { title: string, items: string[] }) => (
  <div className="flex flex-col gap-4">
    <h3 className="font-bold tracking-[3px] text-sm uppercase text-black">{title}</h3>
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item}>
          <a href="#" className="text-gray-600 hover:text-black transition-colors text-sm">{item}</a>
        </li>
      ))}
    </ul>
  </div>
);

const SocialIcon = ({ icon, isDark = false }: { icon: React.ReactNode, isDark?: boolean }) => (
  <div className={`w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center cursor-pointer transition-colors
    ${isDark ? 'bg-black text-white border-black' : 'bg-white text-black hover:bg-black hover:text-white'}`}>
    {icon}
  </div>
);

const PaymentIcon = ({ icon }: { icon: React.ReactNode }) => (
  <div className="bg-white px-2 py-1 rounded-md flex items-center justify-center shadow-sm border border-gray-100 h-8">
    {icon}
  </div>
);

export default Footer;