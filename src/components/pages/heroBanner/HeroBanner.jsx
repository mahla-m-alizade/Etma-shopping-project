import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { getCategories } from '@/api/apis';

import { useRouter } from 'next/navigation';
import Banner from './Banner';
const HeroBanner = (from, to) => {
  const router = useRouter();
  const { value: businessId } = usePersistentState('businessId');
  const { data: categoryList } = useFetch(getCategories, {
    businessId
  });

  const bannerData = categoryList
    ?.filter((cat) => cat.step === 3 && cat.parentId === 23)
    .slice(from, to);

  return <Banner bannerData={bannerData} />;
};

export default HeroBanner;
