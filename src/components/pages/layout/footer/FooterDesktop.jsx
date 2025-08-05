'use client';

import ContactUsDesktop from './footerDesktop/contactUsDesktop';
import ShoppingFacilities from '../../product/ShoppingFacilities';
import FooterCategory from './footerDesktop/FooterCategory';
import FooterDescription from './footerDesktop/FooterDescription';

const FooterDesktop = () => {
  return (
    <div className="hidden md:block bottom-0 pb-0 border-t ">
      <div className="w-full bg-gray-50 text-gray-900 flex flex-col justify-center px-8 py-10">
        <ContactUsDesktop />
        <div className="py-8 lg:mt-3">
          <ShoppingFacilities
            background="bg-gray-50"
            textColor="text-gray-900"
            className="justify-between"
            flex="flex-col"
            size={32}
          />
        </div>
        <FooterCategory />
        <div className="flex justify-center items-center">
          <FooterDescription />
        </div>
        <div className="w-full  mt-10">
          <div className=" text-center text-gray-900 border-t border-gray-400 pt-8">
            <p>&copy; تمام حقوق متعلق به سایت اتما می‌باشد</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterDesktop;
