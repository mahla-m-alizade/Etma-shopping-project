import Services from '@/components/pages/services/Services';
import Image from 'next/image';

export default function Home() {
  const getOrCreateControlID = () => {
    const storageKey = 'userControlID';
    let controlID = localStorage.getItem(storageKey);

    if (!controlID) {
      controlID =
        Math.random().toString(36).substring(2) + Date.now().toString(36);
      localStorage.setItem(storageKey, controlID);
    }

    return controlID;
  };
  return (
    <div
      style={{
        minHeight: '100vh'
      }}
      className="flex flex-col justify-center align-middle items-center min-h-screen"
    >
      <Image
        src="/images/logo/logo.png"
        alt="Logo"
        width={50}
        height={50}
        className="w-[150px] h-auto"
      />
      <h1 className="text-primary text-center text-blue1 md:text-4xl pt-10 md:pt-4 font-bold text-xl md:mb-10 mb-10">
        سامانه جامع فروشگاهی اتما
      </h1>
      <div className="text-center w-full md:w-7/12 py-8 md:px-24  bg-gray-50 border border-1 border-gray-300 shadow-md">
        <div className="items-center align-center justify-center flex-col mb-4">
          <h1 className="text-black text-center text-blue-1 md:text-3xl pt-2 md:pt-4 font-bold text-xl">
            محصولات و خدمات
          </h1>
        </div>
        <div className="text-center flex justify-center items-center content-center w-full min-h-44">
          <Services />
        </div>
      </div>
    </div>
  );
}

// foreeach vs map
// react lifecycle
// react optimazation
// ssr and ssg
// next13 vs next15
