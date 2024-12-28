import LogoLoading from '@/components/common/loading/LogoLoading';
import { LoadingProvider } from '@/context/LoadingContext';
// import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  return (
    <LoadingProvider>
      <LogoLoading />
      <Component {...pageProps} />
    </LoadingProvider>
  );
}

export default MyApp;
