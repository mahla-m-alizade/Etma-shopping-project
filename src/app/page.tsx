import Services from '@/components/services/Services';

export default function Home() {
  return (
    <div
      className="py-10 md:py-24 px-4 md:px-1 text-center"
      style={{
        minHeight: '100vh'
      }}
    >
      <div className="container mx-auto px-[12px] md:px-24 xl:px-12 max-w-[550px] flex items-center align-center justify-center flex-col">
        <h1 className="text-black text-center text-blue-1 md:text-2xl pt-10 pb-16 md:pt-10 md:pb-14 font-sans font-bold text-xl">
          محصولات ما
        </h1>
      </div>
      <div className="text-center flex justify-center items-center content-center height-auto">
        <Services />
      </div>
    </div>
  );
}

export const metadata = {
  title: {
    template: '%s | محصولات ما',
    default: 'محصولات ما'
  }
};
