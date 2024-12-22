import { useEffect } from 'react';

const useCategory = () => {
  const [category, setCategory] = useState();
  const isMounted = useRef();

  useEffect(() => {}, []);

  return <div>useCategory</div>;
};

export default useCategory;
