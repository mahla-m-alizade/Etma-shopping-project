'use client';
import DetailProductStep from '@/components/pages/addProduct/DetailProductStep';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';

export default function Page() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(1);

  const stepperConfig = [
    {
      step: 1,
      title: 'مشخصات',
      icon: <FaInfoCircle />
    },
    {
      step: 2,
      title: 'ویژگی',
      icon: <FaInfoCircle />
    },
    {
      step: 3,
      title: 'قیمت گذاری',
      icon: <FaInfoCircle />
    },
    {
      step: 4,
      title: 'روش ارسال',
      icon: <FaInfoCircle />
    }
  ];

  return (
    <div className="text-black text-center flex justify-center align-center flex-col items-center">
      <div className="flex items-center justify-between w-full mb-10">
        <h1 className="font-bold text-xl">ثبت و ویرایش محصولات</h1>
      </div>
      <div className="w-9/12 bg-white shadow-lg rounded-lg px-36 pt-4 pb-8 h-[calc(100vh-190px)] border border-gray-100 flex flex-col gap-8">
        <div className="relative flex items-center justify-between w-full min-h-28">
          {stepperConfig.map(({ title, step, icon }) => (
            <>
              <div className="absolute left-0 top-2/4 h-0.5 w-full -translate-y-2/4 bg-gray-300"></div>
              <div
                className={`absolute left-0 top-2/4 h-0.5 w-full -translate-y-2/4 transition-all duration-500 ${step < activeStep + 1 ? 'bg-gray-900' : 'bg-gray-400'}`}
              ></div>
              <div
                className={`relative z-10 grid w-10 h-10 font-bold text-white transition-all duration-300 rounded-full place-items-center  ${step < activeStep + 1 ? 'bg-gray-900' : 'bg-gray-400'}`}
              >
                {icon}
                <div className="absolute -bottom-[2rem] w-max text-center">
                  <h6
                    className={`block font-sans text-base antialiased font-semibold leading-relaxed tracking-normal  ${step < activeStep + 1 ? 'text-gray-900' : 'text-gray-400'}`}
                  >
                    {title}
                  </h6>
                </div>
              </div>
            </>
          ))}
        </div>
        {activeStep === 1 && <DetailProductStep />}
        <div
          className={`flex mt-auto ${activeStep > 1 ? 'justify-between' : 'justify-end'}`}
        >
          {activeStep > 1 && (
            <button
              className="select-none rounded-lg bg-white-900 py-3 px-10 text-center align-middle font-sans text-sm font-bold uppercase border-2 bg-gray-900 text-white shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
              type="button"
              onClick={() => {
                setActiveStep((prev) => (prev > 0 ? prev - 1 : prev));
              }}
            >
              قبلی
            </button>
          )}
          {stepperConfig.length + 1 > activeStep && (
            <button
              className="select-none rounded-lg bg-white-900 py-3 px-10 text-center align-middle font-sans text-xs font-bold uppercase border-2 bg-gray-900 text-white shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
              type="button"
              onClick={() => {
                setActiveStep((prev) =>
                  stepperConfig.length + 1 > activeStep ? prev + 1 : prev
                );
              }}
            >
              ثبت و ادامه
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
