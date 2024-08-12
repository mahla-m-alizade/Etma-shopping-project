import SearchBox from '../header/SearchBox';

const FooterDesktop = () => {
  return (
    <div className=" bg-gray-900 lg:flex flex-col items-center justify-center hidden">
      <div className="flex flex-col lg:flex-row gap-14 h-[160px] lg:h-[180px] rounded-md px-9 py-5">
        <div className="flex-1 flex flex-col align-middle items-center justify-center">
          <SearchBox />
        </div>
        <div className="lg:w-3/12 flex flex-col align-middle items-center justify-center">
          <h3 className="text-lg font-bold">ارتباط با ما</h3>
          <p className="text-xs">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گر
          </p>
        </div>
      </div>
      <div className="flex mx-auto text-white py-12 lg:w-10/12">
        <div className="flex-1">
          <p className="text-center">دسته بندی اصلی فروشگاه</p>
          <ul className="text-white text-center flex flex-col gap-1 mt-2">
            <li>عناوین دسته بندی</li>
            <li>عناوین دسته بندی</li>
            <li>عناوین دسته بندی</li>
            <li>عناوین دسته بندی</li>
            <li>عناوین دسته بندی</li>
          </ul>
        </div>
        <div className="flex-1">
          <div className="text-center">
            <h3 className="text-1xl mb-3 font-bold">شعار اصلی کسب و کار</h3>
            <p className="text-sm text-justify">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
              ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز
              و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد{' '}
            </p>
          </div>
          <div className="mt-10 flex flex-col md:flex-row md:justify-center items-center text-sm text-gray-400">
            <p className="order-2 md:order-1 mt-8 md:mt-0">
              &copy; تمام حقوق متعلق به سایت ما می باشد
            </p>
          </div>
        </div>
        <div className="flex-1 flex justify-center gap-4">
          <div className="h-32 w-32 bg-red-400" />
          <div className="h-32 w-32 bg-red-400" />
        </div>
      </div>
    </div>
  );
};

export default FooterDesktop;
