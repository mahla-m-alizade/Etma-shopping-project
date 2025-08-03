import Modal from '@/components/base/modal/Modal';
import Link from 'next/link';

const AuthDropDown = ({ open, setOpen }) => {
  return (
    <Modal setOpen={setOpen} open={open}>
      <div
        id="mega-menu-dropdown"
        className={`absolute top-[6.5rem] w-56 text-sm border border-gray-100 shadow-lg bg-white px-5 py-3 min-h-40 hidden md:block md:max-h-60 ${
          isOpen && 'z-50'
        }`}
      >
        <div className="flex w-full align-center justify-start gap-2 flex-col text-gray-600">
          <Link href={`/dashboard`}>
            <p
              className="max-h-4 mt-2 md:mt-4 cursor-pointer"
              onClick={() => {}}
            >
              حساب کاربری
            </p>
          </Link>
          <Link href="#">
            <p
              className="max-h-4 mt-2 md:mt-4 cursor-pointer"
              onClick={() => {
                handleLogout();
              }}
            >
              خروج
            </p>
          </Link>
        </div>
      </div>
    </Modal>
  );
};

export default AuthDropDown;
