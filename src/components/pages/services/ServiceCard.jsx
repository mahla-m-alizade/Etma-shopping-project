'use client';
import { usePersistentState } from '@/hooks/usePersistentState';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const ServiceCard = ({ title, backGround, imgSrc, id, disabled }) => {
  const { updateValue: changeBusinessId } = usePersistentState('businessId');
  const router = useRouter();

  const handleSelectedBusiness = () => {
    const userAgent = navigator.userAgent;
    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        userAgent
      );

    changeBusinessId(id);
    const path = isMobile ? '/category/product' : '/category';
    router.push(path);
  };

  return (
<<<<<<< HEAD
    <div
      className={`relative group gap-x-3 w-32 h-32 content-center md:h-36 md:w-36 flex flex-col rounded-xl bg-clip-border shadow-card  duration-300 group-hover:opacity-[0.9] md:py-2 cursor-pointer hover:scale-125 shadow-md ${disabled ? `bg-gray-300` : `${backGround}`}`}
    >
      {
        <div
          className="h-full flex flex-col justify-center"
          onClick={handleSelectedBusiness}
        >
          <div className="md:relative md:h-16">
            <div
              className={`flex justify-center align-center h-14 md:h-14 w-full text-white rounded-xl justify-items-center align-middle`}
            >
              <Image
                src={imgSrc}
                alt={title}
                width={50}
                height={50}
                className={`rounded-lg object-contain ${disabled ? 'grayscale' : ''}`}
                style={{
                  height: 'auto',
                  width: 'auto',
                  maxWidth: '100%',
                  maxHeight: '100%'
                }}
              />
            </div>
          </div>
          <div className="w-full mt-2 md:mb-2">
            <p
              className={`inline-block text-center w-full text-sm md:text-lg font-normal ${disabled ? 'text-black' : 'text-white'}`}
            >
              {title}
            </p>
          </div>
        </div>
      }
    </div>
=======
    <>
      <div
        className={`relative group gap-x-3 w-32 h-32 content-center md:h-36 md:w-36 flex flex-col rounded-xl bg-clip-border  duration-300 group-hover:opacity-[0.9] md:py-2 cursor-pointer hover:scale-125 shadow-md ${disabled ? `bg-gray-300` : `${backGround}`}`}
      >
        {
          <div
            className="h-full flex flex-col justify-center"
            onClick={handleSelectedBusiness}
          >
            <div className="md:relative md:h-16">
              <div
                className={`flex justify-center align-center h-14 md:h-14 w-full text-white rounded-xl justify-items-center align-middle`}
              >
                <Image
                  src={imgSrc}
                  alt={title}
                  width={50}
                  height={50}
                  className={`rounded-lg object-contain ${disabled ? 'grayscale' : ''}`}
                  style={{
                    height: 'auto',
                    width: 'auto',
                    maxWidth: '100%',
                    maxHeight: '100%'
                  }}
                />
              </div>
            </div>
            <div className="w-full mt-2 md:mb-2">
              <p
                className={`inline-block text-center w-full text-sm md:text-lg font-normal ${disabled ? 'text-black' : 'text-white'}`}
              >
                {title}
              </p>
            </div>
          </div>
        }
      </div>
    </>
>>>>>>> cc2f1a1 (first commit-first branch)
  );
};

export default ServiceCard;
