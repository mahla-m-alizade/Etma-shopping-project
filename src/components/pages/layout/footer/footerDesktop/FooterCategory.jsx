import InputTypeBase from '@/components/base/input/InputTypeBase';
import FooterCategoryManu from './FooterCategoryManu';
import { FaFacebook } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa';
import { FaTwitter } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa';
import Link from 'next/link';
import { useState } from 'react';

const footerIcons = [
  { id: 1, icon: <FaFacebook className="w-8 h-8" />, route: '#' },
  { id: 2, icon: <FaInstagram className="w-8 h-8" />, route: '#' },
  { id: 3, icon: <FaTwitter className="w-8 h-8" />, route: '#' },
  { id: 4, icon: <FaLinkedin className="w-8 h-8" />, route: '#' }
];

const FooterCategory = () => {
  const [value, setValue] = useState('');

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
                  <Link href={`${icon.route}`} className="text-gray-500">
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
              value={value}
              onChange={(value) => setValue(value)}
              type="text"
              className="w-full text-xs text-gray-900 bg-gray-300 lg:text-base rounded-md border-none focus:outline-none focus:ring-2 focus:ring-slate-200 "
              placeholder="ایمیل"
              autoComplete="off"
            />
            <div className="w-3/12 flex items-center justify-center bg-gray-600 text-gray-100 rounded-md cursor-pointer focus:outline-none">
              ثبت
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterCategory;
