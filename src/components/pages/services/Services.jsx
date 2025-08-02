'use client';
import { getBaskets, getBusiness, handleBasket } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import ServiceCard from './ServiceCard';
import ServicesLoading from './ServicesLoading';

const Services = () => {
  const { data: businessList, loading } = useFetch(getBusiness, {});
  const { refetch: refetchBaskets } = useFetch(getBaskets, {});

  handleBasket({
    id: 17,
    count: 23,
    product: {
      id: 3,
      datetime: '2024-05-26T23:23:08.550',
      name: 'پژو پارس سال',
      statusApproval: 0,
      productType: 1,
      businessID: 1,
      accountToken: 'B81273F4-026B-4AEC-A876-BE8FB8013718',
      categoryIDLevel1: 5,
      categoryIDLevel2: 13,
      categoryIDLevel3: 18,
      memo: 'تست',
      isDeleted: 0,
      count: 1
    }
  }).then(() => {
    refetchBaskets();
  });

  return (
<<<<<<< HEAD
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
=======
    <>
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
    </>
>>>>>>> cc2f1a1 (first commit-first branch)
  );
};

export default Services;
