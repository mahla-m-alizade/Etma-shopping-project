import PhoneNumberInput from '@/components/base/input/PhonenumberInput';
import { useAuth } from '@/context/authContext';
import React, { useState } from 'react';
import OTPInput from 'react-otp-input';
import CountdownTimer from './CountdownTimer';
import { HiOutlineX } from 'react-icons/hi';
import Link from 'next/link';

const Login = ({ setOpen }) => {
  const [step, setStep] = useState(1);
  const [PhoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState(false);
  const [id, setId] = useState();
  const [otpInfo, setOtpInfo] = useState({});
  const [authInfo, setAuthInfo] = useState();
  const [loading, setLoading] = useState(false);
  const { handleLogin, handleCode } = useAuth();


  const handleGetCode = async (PhoneNumber) => {

    console.log('step==>', step);

    console.log(' PhoneNumber ', PhoneNumber);
    const phoneRegex = /^09\d{9}$/;

    console.log(' phoneRegex ', phoneRegex.test(PhoneNumber));

    if (phoneRegex.test(PhoneNumber)) {


      const response = await handleCode({ PhoneNumber });
      console.log('response = await handleCode({ PhoneNumber }', response);


      const { result, status } = response;

      console.log('result[0]?.ID', result[0]?.ID);


      if (status === "DONE") {
        const ID = result[0]?.ID;
        setId(ID);
        setStep(2);
      }
    } else {
      setError('شماره تلفن صحیح نمی باشد');
    }
    console.log('status==>', status);
    console.log('step==>', step);

  };




  const handleSubmit = async () => {

    console.log('handleSubmit', PhoneNumber, id, otp);

    const res = handleLogin({
      PhoneNumber,
      id,
      otp
    });

    console.log('res in handleSubmit', PhoneNumber, id, otp);

    if (res) {
      setOpen(false)
    }
  };

  return (
    <div className="w-full flex flex-col justify-center gap-y-4 divide-y divide-gray-200 divide-solid">
      <div className="pt-4 px-4 sm:hidden flex justify-between">
        <div className="font-normal">
          <h3></h3>
        </div>
        <div className="font-medium text-sm">
          <span className='font-semibold text-sm text-gray-700'>  ورود یا ثبت‌نام </span>
        </div>
        <div className="">
          <div className="">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md bg-white text-gray-400 hover:text-gray-500 p-0"
            >
              <HiOutlineX aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
      {step === 1 && (
        <div className="w-12/12 p-5">
          <PhoneNumberInput
            className="w-full p-1 text-lg  rounded-lg mb-4 text-center"
            setPhoneNumber={setPhoneNumber}
          />
          <div
            className={`${error ? 'text-red-500 text-xs text-right mt-4' : ''}`}
          >
            {error}
          </div>
          <p className="text-center text-xs font-semibold text-gray-500 mt-4">
            با ثبت نام در اتما ,{' '}
            <Link href="#" className="text-indigo-600 hover:underline text-xs">
              قوانین و مقررات
            </Link>{' '}
            استفاده از آن را می‌پذیرم.
          </p>
        </div>
      )}
      {step === 2 && (
        <div className=" flex flex-col items-center space-y-4">
          <div>
            <p>{`کد ارسال شده به موبایل ${PhoneNumber} را وارد کنید `}</p>
          </div>
          <div>
            <p
              className="text-primary text-base font-medium"
              onClick={() => setStep(1)}
            >{`تغییر شماره تلفن`}</p>
          </div>
          <div className="flex items-center justify-start space-x-2">
            <OTPInput
              value={otp}
              onChange={(value) => setOtp(value)}
              numInputs={6}
              inputType="tel"
              renderSeparator={<div style={{ width: '10px' }}></div>}
              separator={<span>-</span>}
              containerStyle="otp-container"
              inputStyle=""
              renderInput={(props, index) => (
                <input
                  {...props}
                  style={{
                    border: '1px solid #e0e0e0',
                    width: '50px',
                    height: '50px',
                    borderRadius: '8px',
                    color: '#666468',
                    textAlign: 'center',
                    fontSize: '18px',
                    fontWeight: ''
                  }}
                />
              )}
              isInputNum
              shouldAutoFocus
            />
          </div>
          <CountdownTimer text="ارسال مجدد" />
        </div>
      )}
      <div className={`mt-2 w-full`}>
        {step === 1 && (
          <button
            type="button"
            onClick={() => {
              handleGetCode(PhoneNumber);
            }}
            className="inline-flex w-full justify-center rounded-md bg-primary text-sm font-semibold text-white shadow-sm hover:bg-primary"
          >
            دریافت کد
          </button>
        )}
        {step === 2 && (
          <button
            type="button"
            onClick={() => {
              handleSubmit();
            }}
            className="inline-flex w-full justify-center rounded-md bg-primary text-sm font-semibold text-white shadow-sm hover:bg-primary"
          >
            تایید
          </button>
        )}
      </div>
    </div>
  );
};

export default Login;
