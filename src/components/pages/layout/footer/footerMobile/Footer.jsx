import { title } from 'process';
import { useState } from 'react';
import { IoIosArrowUp } from 'react-icons/io';
import { IoIosArrowDown } from 'react-icons/io';
import FooterTextSection from '../FooterTextSection';

const etmaServicesTitle = [
  { id: 1, title: 'اتما در فروش' },
  { id: 2, title: 'فرصت های شغلی ' },
  { id: 3, title: 'گزارش تخلف' },
  { id: 4, title: 'تماس با اتما' },
  { id: 5, title: 'درباره اتما' }
];

const customerServiceTitle = [
  { id: 1, title: 'پاسخ به پرسش های متداول' },
  { id: 2, title: 'فرصت های شغلی ' },
  { id: 3, title: 'روش بازگشت کالا' },
  { id: 4, title: 'حریم خصوصی' }
];

const shoppingGuideTitle = [
  { id: 1, title: 'نحوه ثبت سفارش' },
  { id: 2, title: 'رویه ارسال سفارش' },
  { id: 3, title: 'شیوه های پرداخت' }
];

const Footer = () => {
  const [visibleSections, setVisibleSections] = useState({
    etmaServices: false,
    customerService: false,
    shoppingGuide: false
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleVisibility = (section) => {
    setVisibleSections((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="w-full md:hidden flex flex-col">
      <div className="h-96 w-full right-0 left-0 bottom-0">
        <div className="w-full flex justify-center items-center">
          <div
            onClick={scrollToTop}
            className="flex items-center gap-x-2 p-4  text-cyan-500 cursor-pointer"
          >
            <div className="text-sm font-light">بازگشت به بالا</div>
            <IoIosArrowUp className="text-base font-bold" size={18} />
          </div>
        </div>
        <div className="w-full flex flex-col justify-center items-center from">
          <div className="w-11/12">
            <div className="flex flex-col px-8 border-b border-gray-300 pb-6">
              <div
                onClick={() => toggleVisibility('etmaServices')}
                className="flex justify-between cursor-pointer"
              >
                <div className="text-gray-800 text-sm font-semibold">
                  با اتما
                </div>
                <IoIosArrowDown
                  className="text-base font-bold cursor-pointer"
                  size={18}
                />
              </div>
              {visibleSections?.etmaServices && (
                <div className="pt-4">
                  {etmaServicesTitle?.map((service) => (
                    <div key={service.id} className="text-sm pt-1 font-normal">
                      {service.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="w-11/12">
            <div className="flex flex-col px-8 border-b border-gray-300 pb-6 pt-6">
              <div className="flex justify-between">
                <div
                  onClick={() => toggleVisibility('customerService')}
                  className="text-gray-800 text-sm font-semibold cursor-pointer"
                >
                  خدمات مشتریان
                </div>
                <IoIosArrowDown
                  className="text-base font-bold cursor-pointer"
                  size={18}
                />
              </div>
              {visibleSections?.customerService && (
                <div className="pt-4">
                  {customerServiceTitle?.map((service) => (
                    <div key={service.id} className="text-sm pt-1 font-normal">
                      {service.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="w-11/12">
            <div className="flex flex-col px-8 border-b border-gray-300 pb-6 pt-6">
              <div
                onClick={() => toggleVisibility('shoppingGuide')}
                className="flex justify-between cursor-pointer"
              >
                <div className="text-gray-800 text-sm font-semibold">
                  راهنمای خرید از اتما
                </div>
                <IoIosArrowDown className="text-base font-bold" size={18} />
              </div>
              {visibleSections?.shoppingGuide && (
                <div className="pt-4">
                  {shoppingGuideTitle?.map((service) => (
                    <div key={service.id} className="text-sm pt-1 font-normal">
                      {service.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="w-11/12 mb-28 mt-8">
            <FooterTextSection
              textColor="text-gray-500"
              fromColor="from-gray-50"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
