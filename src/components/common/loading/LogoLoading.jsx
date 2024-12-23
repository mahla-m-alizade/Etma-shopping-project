import { useLoading } from '@/context/LoadingContext';

const LogoLoading = () => {
  const { loading } = useLoading();

  if (!loading) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-90 z-[9999] animate-fadeInOut">
      <img
        src="/images/logo/logo.png"
        alt="Logo"
        className="w-[150px] h-auto animate-spin"
      />
    </div>
  );
};

export default LogoLoading;
