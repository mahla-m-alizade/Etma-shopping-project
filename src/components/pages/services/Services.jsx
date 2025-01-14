'use client';
import { getBusiness } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import ServiceCard from './ServiceCard';
import ServicesLoading from './ServicesLoading';

const Services = () => {
  const { data: businessList, loading } = useFetch(getBusiness, {});

  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 justify-center items-center content-center gap-5 md:gap-x-5 md:gap-y-5 md:grid-cols-3">
      {loading ? (
        <ServicesLoading length={4} />
      ) : (
        businessList?.map(({ id, backGround, imgSrc, title }) => (
          <ServiceCard
            key={title}
            backGround={backGround}
            imgSrc={imgSrc}
            title={title}
            id={id}
          />
        ))
      )}
    </div>
  );
};

export default Services;
