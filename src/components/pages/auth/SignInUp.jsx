'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function SignInUp() {
  const [signIn, setSignIn] = useState(false);
  return (
    <div className="sign-in-up-direction py-10 max-md:px-4">
      <div
        className={`container bg-[#ffffff] rounded-[10px] relative overflow-hidden w-[768px] max-md:w-[380px] max-w-full min-h-[510px] sign-in-up-box-shadow`}
        id="container"
      >
        <div
          className={`form-container sign-up-container ${signIn && ' translate-x-full opacity-100 z-[5] sign-in-up-aninmation-show max-md:translate-x-0'} absolute top-0 h-full transition-all duration-[.6s] ease-in-out -left-0 w-1/2 max-md:w-full opacity-0 z-[1] `}
        >
          <form
            action="#"
            className="bg-[#ffffff] flex items-center justify-center flex-col py-4 px-[50px] max-sm:px-4 h-full text-center"
          >
            <h1 className=" font-bold m-0 text-[20px] text-black my-[.67em]">
              ثبت نام
            </h1>
            <input
              type="text"
              placeholder="موبایل"
              className="bg-[#eee] border-none py-2 px-4 my-2 mx-0 w-full text-sm"
            />
            <input
              type="password"
              placeholder="رمز عبور"
              className="bg-[#eee] border-none py-2 px-4 my-2 mx-0 w-full text-sm"
            />
            <input
              type="email"
              placeholder="نام"
              className="bg-[#eee] border-none py-2 px-4 my-2 mx-0 w-full text-sm"
            />
            <input
              type="email"
              placeholder="نام خانوادگی"
              className="bg-[#eee] border-none py-2 px-4 my-2 mx-0 w-full text-sm"
            />
            <input
              type="text"
              placeholder="کد ملی"
              className="bg-[#eee] border-none py-2 px-4 my-2 mx-0 w-full text-sm"
            />
            <input
              type="text"
              placeholder="معرف"
              className="bg-[#eee] border-none py-2 px-4 my-2 mx-0 w-full text-sm"
            />
            <button className="mt-4 rounded-[20px] border-[1px] border-primary bg-primary text-[#ffffff] text-xs font-bold py-3 px-11 tracking-[1px] transform ease-in delay-[80ms] active:scale-[.95] focus:outline-none">
              ثبت نام
            </button>
            <div className="flex flex-col md:hidden">
              <span className="text-black mt-3 text-sm">
                قبلا ثبت نام کردی؟
              </span>
              <button
                type="button"
                className="mt-1 text-sm text-[#155e75] "
                onClick={() => setSignIn(false)}
              >
                ورود
              </button>
            </div>
          </form>
        </div>
        <div
          className={`form-container sign-in-container ${signIn && ' translate-x-full'} absolute top-0 h-full transition-all duration-[.6s] ease-in-out left-0 w-1/2 max-md:w-full max-md:translate-x-0 z-[2]`}
        >
          <form
            action="#"
            className="bg-[#ffffff] flex items-center justify-center flex-col py-0 px-[50px] max-sm:px-4 h-full text-center"
          >
            <h1 className=" font-bold m-0 text-[20px] text-black my-[.67em] ">
              ورود
            </h1>
            <input
              type="text"
              placeholder="موبایل"
              className="bg-[#eee] border-none py-2 px-4 my-2 mx-0 w-full text-sm"
            />
            <input
              type="password"
              placeholder="رمز عبور"
              className="bg-[#eee] border-none py-2 px-4 my-2 mx-0 w-full text-sm"
            />
            <Link
              href="#"
              className="text-[#333] text-sm no-underline my-4 mx-0"
            >
              رمزت رو فراموش کردی؟
            </Link>
            <button className="rounded-[20px] border-[1px] border-primary bg-primary text-[#ffffff] text-xs font-bold py-3 px-11 tracking-[1px] transform ease-in delay-[80ms] active:scale-[.95] focus:outline-none">
              ورود
            </button>
            <div className="flex flex-col md:hidden">
              <span className="text-black mt-3 text-sm">
                هنوز ثبت نام نکردی؟
              </span>
              <button
                type="button"
                className="mt-1 text-sm text-primary"
                onClick={() => setSignIn(true)}
              >
                ثبت نام
              </button>
            </div>
          </form>
        </div>
        <div
          className={`overlay-container ${signIn && ' -translate-x-full'} absolute top-0 left-1/2 w-1/2 h-full overflow-hidden transform duration-[.6s] ease-in-out z-[100] max-md:hidden`}
        >
          <div
            className={`overlay ${signIn && ' translate-x-1/2'} sign-in-up-bg-position text-[#ffffff] relative -left-0 h-full w-[200%] translate-x-0 transform duration-[0.6s] ease-in-out`}
          >
            <div
              className={`overlay-panel absolute flex items-center justify-center flex-col py-0 px-10 text-center top-0 h-full w-1/2 transform duration-[.6s] ease-in-out overlay-left translate-x-0 ${signIn && ' translate-x-0'}`}
            >
              <h1 className=" font-bold m-0">هنوز ثبت نام نکردی؟</h1>
              <p className=" text-sm font-thin leading-5 tracking-[.5px] mt-5 mr-0 mb-[30px]">
                برای استفاده از سایت لازمه اول ثبت نام کنی
              </p>
              <button
                className="ghost bg-transparent border-[#ffffff] rounded-[20px] border-[1px] bg-primary text-[#ffffff] text-xs font-bold py-3 px-11 tracking-[1px] transform ease-in delay-[80ms] active:scale-[.95] focus:outline-none"
                id="signIn"
                onClick={() => setSignIn(true)}
              >
                ثبت نام
              </button>
            </div>
            <div
              className={`overlay-panel absolute flex items-center justify-center flex-col py-0 px-10 text-center top-0 h-full w-1/2 transform duration-[.6s] ease-in-out overlay-right right-full translate-x-0 ${signIn && ' translate-x-full'}`}
            >
              <h1 className="font-bold m-0">خوشحالیم که برگشتی</h1>
              <p className=" text-sm font-thin leading-5 tracking-[.5px] mt-5 mr-0 mb-[30px]">
                برای استفاده از تمام امکانات سایت لطفا وارد شوید
              </p>
              <button
                className="ghost bg-transparent border-[#ffffff] rounded-[20px] border-[1px] bg-[#FF4B2B] text-[#ffffff] text-xs font-bold py-3 px-11 tracking-[1px] transform ease-in delay-[80ms] active:scale-[.95] focus:outline-none"
                id="signUp"
                onClick={() => setSignIn(false)}
              >
                ورود
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
