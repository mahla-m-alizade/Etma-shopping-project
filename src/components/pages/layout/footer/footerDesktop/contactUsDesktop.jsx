'use client';

import Image from 'next/image';
import Link from 'next/link';
import { IoIosArrowUp } from 'react-icons/io';

const contactus = [
  { id: 1, title: 'تلفن پشتیبانی ۶۱۹۳۰۰۰۰ - ۰۲۱' },
  { id: 2, title: '۰۲۱-۹۱۰۰۰۱۰۰' },
  { id: 3, title: '۷ روز هفته، ۲۴ ساعته پاسخگوی شما هستیم' }
];

const ContactUsDesktop = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full flex justify-between my-6">
      <div className="w-11/12">
        <div className="w-24">
          <Link href="/" className="cursor-pointer flex items-center">
            <Image
              src="/images/logo/logo.png"
              alt="Logo"
              width={100}
              height={100}
              className="rounded-lg  md:w-20 md:h-16"
            />
          </Link>
        </div>
        <div className="w-full my-5">
          <div className="flex flex-row gap-1 items-center">
            {contactus?.map((conectItem, index) => (
              <div
                className="flex items-center flex-row justify-center"
                key={conectItem.id}
              >
                <p className="text-xs">{conectItem?.title}</p>

                {index !== contactus.length - 1 && (
                  <div className="mx-5 text-neutral-700 flex justify-center">
                    |
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="w-52 h-8  flex items-center justify-center mt-4">
        <div
          onClick={scrollToTop}
          className="rounded-md flex items-center gap-4 px-6 py-2 bg-gray-400 text-gray-50 cursor-pointer"
        >
          <div className="text-sm font-normal">بازگشت به بالا</div>
          <IoIosArrowUp className="text-base font-bold" size={20} />
        </div>
      </div>
    </div>
  );
};

export default ContactUsDesktop;
