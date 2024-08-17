import { UserIcon } from '@heroicons/react/outline';

const FooterMobile = () => {
  return (
    <div className="h-20 bg-gray-900 lg:hidden flex flex-row items-center justify-center gap-1 px-4 mt-auto">
      <div className="w-1/4 text-center flex flex-col justify-center items-center gap-2">
          <div className="w-[25px] h-[20px]">
            <UserIcon />
          </div>
          <p className="text-xs">دسته بندی</p>
      </div>
      <div className="w-1/4 text-center flex flex-col justify-center items-center gap-2">
          <div className="w-[25px] h-[20px]">
            <UserIcon />
          </div>
          <p className="text-xs">فیلتر محصولات</p>
      </div>
      <div className="w-1/4 text-center flex flex-col justify-center items-center gap-2">
          <div className="w-[25px] h-[20px]">
            <UserIcon />
          </div>
          <p className="text-xs">حساب کاربری</p>
      </div>
      <div className="w-1/4 text-center flex flex-col justify-center items-center gap-2">
          <div className="w-[25px] h-[20px]">
            <UserIcon />
          </div>
          <p className="text-xs">حساب کاربری</p>
      </div>
    </div>
  );
};

export default FooterMobile;
