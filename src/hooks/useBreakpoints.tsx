import { useMediaQuery } from 'react-responsive';

export const useMediaQueryWrapper = (): boolean => {
  return useMediaQuery({ query: '(max-width: 768px)' });
};
