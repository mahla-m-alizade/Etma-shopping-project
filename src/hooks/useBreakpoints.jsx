import { useMediaQuery } from 'react-responsive';

export const useMediaQueryWrapper = () => {
  return useMediaQuery({ query: '(max-width: 768px)' });
};
