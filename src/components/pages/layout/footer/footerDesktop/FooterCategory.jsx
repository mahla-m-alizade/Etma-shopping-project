import InputTypeBase from '@/components/base/input/InputTypeBase';
import FooterCategoryManu from './FooterCategoryManu';
import { FaFacebook } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa';
import { FaTwitter } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa';
import Link from 'next/link';

const footerIcons = [
  { id: 1, icon: <FaFacebook className="w-8 h-8" />, route: '#' },
  { id: 2, icon: <FaInstagram className="w-8 h-8" />, route: '#' },
  { id: 3, icon: <FaTwitter className="w-8 h-8" />, route: '#' },
  { id: 4, icon: <FaLinkedin className="w-8 h-8" />, route: '#' }
];

const FooterCategory = () => {
  return (
    <div className="w-12/12 flex justify-between gap-x-4 py-8">
      <div className="w-7/12">
        <FooterCategoryManu />
      </div>
      <div className="w-3/12 flex flex-col">
        <div className="">
          <p>همراه ما باشید!</p>
          <div className="w-12/12 xl:w-8/12">
            <ul className="flex justify-between mt-5 ">
              {footerIcons?.map((icon) => (
                <li key={icon.id}>
                  <Link href={`${icon.route}`} className="text-gray-400">
                    {icon.icon}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-8">
          <div className="text-sm">
            <p className="text-sm">
              با ثبت ایمیل، از جدید‌ترین تخفیف‌ها با‌خبر شوید
            </p>
          </div>
          <div className="w-12/12 flex pt-4 gap-x-2">
            <InputTypeBase
              type="text"
              className="w-full text-xs text-gray-900 bg-gray-200 lg:text-base rounded-md"
              placeholder="ایمیل"
              autoComplete="off"
            />
            <div className="w-3/12 flex items-center justify-center bg-gray-500 text-gray-200 rounded-md cursor-pointer">
              ثبت
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterCategory;
