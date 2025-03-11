import localFont from 'next/font/local';

export const iranSansX = localFont({
  src: [
    {
      path: '../../public/fonts/woff2/IRANSansX-Thin.woff2',
      weight: '100',
      style: 'normal'
    },
    {
      path: '../../public/fonts/woff2/IRANSansX-Light.woff2',
      weight: '300',
      style: 'normal'
    },
    {
      path: '../../public/fonts/woff2/IRANSansX-Regular.woff2',
      weight: '400',
      style: 'normal'
    },
    {
      path: '../../public/fonts/woff2/IRANSansX-Medium.woff2',
      weight: '500',
      style: 'normal'
    },
    {
      path: '../../public/fonts/woff2/IRANSansX-Bold.woff2',
      weight: '700',
      style: 'normal'
    },
    {
      path: '../../public/fonts/woff2/IRANSansX-Black.woff2',
      weight: '900',
      style: 'normal'
    }
  ],
  variable: '--font-iranSansX',
  display: 'swap'
});
