'use client';

import { getBusinessList } from '@/api/endpoint';
import ServiceCard from '@/components/ServiceCard';
import { useEffect, useState } from 'react';

export default function Home() {
  const [businessList, setBusinessList] = useState([]);
  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );

  useEffect(() => {
    (async () => {
      const result = await getBusinessList();
      setBusinessList(result);
    })();
  }, []);

  return (
    <div
      className="py-10 lg:py-24 px-4 lg:px-1"
      style={{
        minHeight: '100vh',
      }}
    >
      <div className="container mx-auto px-[12px] md:px-24 xl:px-12 max-w-[550px] flex items-center align-center justify-center flex-col">
        <h1 className="text-black text-center text-blue-1 lg:text-2xl pt-10 pb-16 lg:pt-10 lg:pb-14 font-sans font-bold text-xl">
          محصولات ما
        </h1>
        <div className="grid grid-cols-2 xl:grid-cols-3 justify-center items-center content-center gap-x-6 gap-y-5 lg:gap-x-20 lg:gap-y-3 lg:grid-cols-3">
          {businessList.map(({ backGround, imgSrc, title, navigateTo }) => (
            <ServiceCard
              key={imgSrc}
              backGround={backGround}
              imgSrc={imgSrc}
              title={title}
              navigateTo={isMobile ? 'category/product' : '/category'}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
