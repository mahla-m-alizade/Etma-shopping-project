import { HiArrowLeft } from 'react-icons/hi';
import Image from 'next/image';
const SectionTitle = ({ title, badgeText }) => {
  return (
    <div className="h-[181px] px-5 lg:px-0  sm:h-[187px] lg:h-[110px] flex items-center">
      <div className="flex flex-col pt-4 pb-3 px-5 bg-neutral-200 rounded-xl  lg:flex-row w-full h-full items-start lg:items-center justify-between">
        <div className="lg:gap-6 lg:flex h-full w-auto lg:items-center">
          <div className=" font-bold text-secondary flex items-center lg:mx-5">
            <Image
              src={'/images/sectionTitle/fresh.png'}
              alt={''}
              width={100}
              height={100}
              className=" object-cover  object-center w-[40px] h-auto lg:w-[66px] "
            />
            <p className="text-xl lg:text-2xl  whitespace-nowrap font-bold">
              {title}
            </p>
          </div>
          <div className="flex items-center bg-secondary text-center mx-2 rounded-full px-3 justify-center h-[28px] w-[109px]">
            <p className="  whitespace-nowrap  h-auto text-white text-xs font-bold">
              {' '}
              {badgeText}{' '}
            </p>
          </div>
        </div>
        {/*    ///////////////////  */}
        <div className="flex items-center justify-between lg:justify-end lg:gap-2 w-full">
          {/* 3 circules */}
          <div className="flex gap-2">
            <div className="bg-white  h-[74px] w-[74px] rounded-full  relative">
              <div className="overflow-hidden h-[74px] w-[74px]  rounded-full flex items-center justify-center">
                <Image
                  src={'/images/sectionTitle/product-honey.png'}
                  alt={''}
                  width={58}
                  height={58}
                  className=" object-center  "
                />
              </div>
              <div className="rounded-full h-auto w-auto px-1 bg-red-600 absolute bottom-0 right-0 flex justify-center">
                <p className=" text-center h-5 w-7 text-nowrap text-sm text-white ">
                  70%
                </p>
              </div>
            </div>
            <div className="bg-white  h-[74px] w-[74px] rounded-full  relative">
              <div className="overflow-hidden h-[74px] w-[74px]  rounded-full flex items-center justify-center">
                <Image
                  src={'/images/sectionTitle/product-roll.png'}
                  alt={''}
                  width={58}
                  height={58}
                  className=" object-center  "
                />
              </div>
              <div className="rounded-full h-auto w-auto px-1 bg-red-600 absolute bottom-0 right-0 flex justify-center">
                <p className=" text-center h-5 w-7 text-nowrap text-sm text-white ">
                  60%
                </p>
              </div>
            </div>
            <div className="bg-white  h-[74px] w-[74px] rounded-full  relative">
              <div className="overflow-hidden h-[74px] w-[74px]  rounded-full flex items-center justify-center">
                <Image
                  src={'/images/sectionTitle/product-ham.png'}
                  alt={''}
                  width={58}
                  height={58}
                  className=" object-center  "
                />
              </div>
              <div className="rounded-full h-auto w-auto px-1 bg-red-600 absolute bottom-0 right-0 flex justify-center">
                <p className=" text-center h-5 w-7 text-nowrap text-sm text-white ">
                  50%
                </p>
              </div>
            </div>
            <div className="bg-white  hidden lg:flex h-[74px] w-[74px] rounded-full  relative">
              <div className="overflow-hidden h-[74px] w-[74px]  rounded-full flex items-center justify-center">
                <Image
                  src={'/images/sectionTitle/product-bottle.png'}
                  alt={''}
                  width={58}
                  height={58}
                  className=" object-center  "
                />
              </div>
              <div className="rounded-full h-auto w-auto px-1 bg-red-600 absolute bottom-0 right-0 flex justify-center">
                <p className=" text-center h-5 w-7 text-nowrap text-sm text-white ">
                  45%
                </p>
              </div>
            </div>

            <div className="bg-white  hidden lg:flex h-[74px] w-[74px] rounded-full  relative">
              <div className="overflow-hidden h-[74px] w-[74px]  rounded-full flex items-center justify-center">
                <Image
                  src={'/images/sectionTitle/product-plastic.png'}
                  alt={''}
                  width={58}
                  height={58}
                  className=" object-center  "
                />
              </div>
              <div className="rounded-full h-auto w-auto px-1 bg-red-600 absolute bottom-0 right-0 flex justify-center">
                <p className=" text-center h-5 w-7 text-nowrap text-sm text-white ">
                  70%
                </p>
              </div>
            </div>

            <div className="bg-white hidden lg:flex h-[74px] w-[74px] rounded-full  relative">
              <div className="overflow-hidden h-[74px] w-[74px]  rounded-full flex items-center justify-center">
                <Image
                  src={'/images/sectionTitle/product-jelly.png'}
                  alt={''}
                  width={58}
                  height={58}
                  className=" object-center  "
                />
              </div>
              <div className="rounded-full h-auto w-auto px-1 bg-red-600 absolute bottom-0 right-0 flex justify-center">
                <p className=" text-center h-5 w-7 text-nowrap text-sm text-white ">
                  60%
                </p>
              </div>
            </div>
          </div>

          <div className="w-[44px]  h-[44px] lg:w-auto flex items-center lg:px-5 flex-nowrap p-3 bg-white rounded-full">
            <p className=" hidden text-secondary  lg:flex font-bold ml-2">
              بیش از 100 کالا
            </p>
            <HiArrowLeft className="text-secondary text-lg font-bold" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionTitle;
