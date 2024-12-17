import Services from '@/components/pages/services/Services';

export default function Home() {
  return (
    <div
      style={{
        minHeight: '100vh'
      }}
      className="flex justify-center align-middle items-center"
    >
      <div className="text-center w-7/12 py-16 px-24  bg-gray-50 border border-1 border-gray-300">
        <div className="items-center align-center justify-center flex-col">
          <h1 className="text-black text-center text-blue-1 md:text-3xl pt-10 md:pt-4 font-bold text-xl">
            محصولات ما
          </h1>
        </div>
        <div className="text-center flex justify-center items-center content-center w-full min-h-80">
          <Services />
        </div>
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
