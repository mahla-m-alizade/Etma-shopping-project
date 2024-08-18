import { UserCircleIcon } from '@heroicons/react/outline';

const AuthButton = () => {
  return (
    <div className="w-full flex mt-16  justify-end">
      <UserCircleIcon className="h-8 text-gray-300  hover:text-white" />
      {/* <p className="text-white mt-2 text-sm">حساب کاربری</p> */}
    </div>
  );
};

export default AuthButton;
