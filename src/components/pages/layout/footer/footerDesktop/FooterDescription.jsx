import { useState } from 'react';
import Elogo from '../../../../../../public/images/namad/logo.png';
import Image from 'next/image';
import FooterTextSection from '../FooterTextSection';

const logos = [
  { id: 1, src: Elogo },
  { id: 2, src: Elogo },
  { id: 3, src: Elogo },
  { id: 4, src: Elogo }
];

const FooterDescription = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="w-12/12 flex justify-between mt-8 pt-12 gap-4  text-gray-400 border-t border-gray-600 ">
      {/* Text Section */}
      <div className="w-7/12">
        <FooterTextSection
          textColor="text-gray-300"
          fromColor="from-gray-900"
        />
      </div>

      {/* Logos Section */}
      <div className="w-4/12">
        <div className="flex flex-wrap justify-between gap-2">
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="border border-gray-500 rounded-md p-2 bg-gray-800"
            >
              <Image
                src={logo.src}
                width={100}
                height={100}
                className="w-[75px] h-[75px] object-cover"
                alt="logo"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default FooterDescription;
