'use client';
import { getBusiness } from '@/api/endpoint';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ServiceCard from './ServiceCard';

const Services = () => {
  const { businessID } = useParams();
  const [businessList, setBusinessList] = useState([]);
  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );

  useEffect(() => {
    (async () => {
      const result = await getBusiness({
        BusinessID: businessID
      });
      setBusinessList(result);
    })();
  }, []);
  return (
    <div className="md:w-4/12 grid grid-cols-2 xl:grid-cols-3 justify-center items-center content-center gap-x-5 gap-y-5 md:gap-x-5 md:gap-y-10 md:grid-cols-3">
      {businessList?.map(({ backGround, imgSrc, title, navigateTo }) => (
        <ServiceCard
          key={title}
          backGround={backGround}
          imgSrc={imgSrc}
          title={title}
          navigateTo={isMobile ? 'category/product' : '/category'}
        />
      ))}
    </div>
  );
};

export default Services;
