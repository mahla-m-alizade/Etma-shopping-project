import { useAuth } from '@/context/authContext';
import OTPInput from 'react-otp-input';
import React, { useState } from 'react';
import CountdownTimer from './CountdownTimer';
import PhoneNumberInput from '@/components/base/input/PhonenumberInput';
import { handleLogin } from '@/api/apis';

const Login = ({ handleClose }) => {
    const [step, setStep] = useState(1);
    const [PhoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [error, setError] = useState(false);
    const [id, setId] = useState()
    const [otpInfo, setOtpInfo] = useState({});
    const [authInfo, setAuthInfo] = useState();
    const [loading, setLoading] = useState(false);
    const { login } = useAuth()

    const handleGetCode = async (PhoneNumber) => {
        const phoneRegex = /^09\d{9}$/;
        if (phoneRegex.test(PhoneNumber)) {
            const { result, status } = await handleLogin({ PhoneNumber });
            if (status === 'DONE') {
                const ID = result[0]?.ID
                setId(ID)
                setStep(2)
            }
        } else {
            setError('شماره تلفن صحیح نمی باشد')
        }
    }

    const handleSubmit = async () => {
        const res = login({
            PhoneNumber, id, otp
        })
        if (res) {
            handleClose();
        }
    }

    return (
        <div className='w-full flex flex-col justify-center'>
            {step === 1 && (
                <div className="w-12/12" >
                    <PhoneNumberInput
                        className="w-full p-1 text-lg border border-gray-300 rounded-lg mb-4 text-center"
                        setPhoneNumber={setPhoneNumber} />
                    <div className={`${error ? 'text-red-600 text-xs text-right mt-4' : ''}`}>
                        {error}
                    </div>
                    <p className="text-xs font-semibold text-gray-500 my-4">
                        با ثبت نام در  اتما , <a href="#" className="text-indigo-600 hover:underline text-xs">قوانین و مقررات</a> استفاده از آن را می‌پذیرم.
                    </p>
                </div>
            )}
            {step === 2 && (
                <div className=" flex flex-col items-center space-y-4">
                    <div>
                        <p>{`کد ارسال شده به موبایل ${PhoneNumber} را وارد کنید `}</p>
                    </div>
                    <div>
                        <p className='text-primary text-base font-medium' onClick={() => setStep(1)}>{`تغییر شماره تلفن`}</p>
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
                                        border: "1px solid #e0e0e0",
                                        width: "50px",
                                        height: "50px",
                                        borderRadius: "8px",
                                        color: "#666468",
                                        textAlign: "center",
                                        fontSize: "18px",
                                        fontWeight: ""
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
            <div className={`mt-8 sm:mt-6 w-full`}>
                {
                    step === 1 && (
                        <button
                            type="button"
                            onClick={() => {
                                handleGetCode(PhoneNumber);
                            }}
                            className="inline-flex w-full justify-center rounded-md bg-primary text-sm font-semibold text-white shadow-sm hover:bg-primary"
                        >
                            دریافت کد
                        </button>
                    )
                }
                {
                    step === 2 && (
                        <button
                            type="button"
                            onClick={() => {
                                handleSubmit();
                            }}
                            className="inline-flex w-full justify-center rounded-md bg-primary text-sm font-semibold text-white shadow-sm hover:bg-primary"
                        >
                            تایید
                        </button>
                    )
                }
            </div>
        </div>
    )
}

export default Login