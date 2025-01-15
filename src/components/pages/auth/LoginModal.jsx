


import { handleLogin } from '@/api/apis';
import PhoneNumberInput from '@/components/base/input/PhonenumberInput';
import Modal from '@/components/base/modal/Modal';
import { useAuth } from '@/context/authContext';
import { useRouter } from 'node_modules/next/navigation';
import { useState } from 'react';
import OtpInput from 'react-otp-input';
// +989185514535
// +989306885720
const LoginModal = ({ open, setOpen }) => {
  const [step, setStep] = useState(1);
  const [PhoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('-');
  const [error, setError] = useState(false);
  const [id, setId] = useState()
  const [otpInfo, setOtpInfo] = useState({});
  const [authInfo, setAuthInfo] = useState();
  const [loading, setLoading] = useState(false);
  const { login } = useAuth()




  const validatePhoneNumber = (number) => {
    const regex = /^\\+?\\d{10,14}$/;
    return regex.test(number);
  };

  const handleSubmit = async () => {
    if (step === 1) {
      // if (!validatePhoneNumber(PhoneNumber)) {
      //   return (
      //     setOpen(true),
      //     setError(true)
      //   )
      // }

      const { result, status } = await handleLogin({ PhoneNumber });
      if (status === 'DONE') {
        const ID = result[0]?.ID
        setId(ID)
        setOpen(true)
        setStep(2)
      }


      console.log(result);
    }
    //step 2
    if (step === 2) {
      const res = login({
        PhoneNumber, id, otp
      })
      console.log('res step 2', res);

    }
  }



  return (
    <Modal
      title={step === 1 ? ' ورود | ثبت‌نام ' : 'کد ارسال شده به موبایل خود را وارد کنید '}
      open={open}
      setOpen={setOpen}
      handleSubmit={handleSubmit}
      error={error}
      cancleStyle='hidden'
    >
      {step === 1 && (
        <div className="w-12/12" >
          <PhoneNumberInput
            styleInput="w-full p-3 text-lg border border-gray-300 rounded-lg mb-4 text-center focus:outline-none focus:ring-2 focus:ring-indigo-500"
            setPhoneNumber={setPhoneNumber} />
          <div className={`${error ? 'text-red-600 text-xs text-right mt-4' : ''}`}>
            {error ? 'شماره موبایل نامعتبر است' : ''}
          </div>
          <p className="  text-xs text-gray-500 my-4">
            با ثبت نام در  اتما , <a href="#" className="text-indigo-600 hover:underline text-xs">قوانین و مقررات</a> استفاده از آن را می‌پذیرم.
          </p>
        </div>
      )}
      {step === 2 && (
        <div className=" flex flex-col items-center space-y-4">

          {/* {authInfo?.Msg && (
            <p className="text-sm text-right text-primary">{authInfo?.Msg}</p>
          )} */}
          {/* <div className="flex items-center space-x-2" dir="ltr">
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={6}
              renderSeparator={<div style={{ width: '10px' }}></div>}
              inputStyle={{
                border: '1px solid #e0e0e0
                width: '50px',             
                height: '50px',              
                borderRadius: '8px',         
                backgroundColor: '#f9fafc', 
                color: '#b0b0b0',       
                textAlign: 'center',        
                fontSize: '18px',         
                fontWeight: 'bold',   
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)', 
              }}
              renderInput={(props) => <input {...props} />}
            />
          </div> */}
          <div className="flex items-center space-x-2" dir="ltr">
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={6}
              renderSeparator={<div style={{ width: '10px' }}></div>}
              renderInput={(props, index) => (
                <input
                  {...props}
                  style={{
                    border: "1px solid #e0e0e0",
                    width: "50px",
                    height: "50px",
                    borderRadius: "8px",
                    backgroundColor: "#f9fafc",
                    color: "#666468",
                    textAlign: "center",
                    fontSize: "18px",
                    fontWeight: "bold",
                    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                  }}
                  value={otp[index] || "-"}
                />
              )}
            />
          </div>
        </div>
      )}
    </Modal>
  );
};

export default LoginModal;

//نکات

//  زماتی که  شماره نادرست باشد ارور نمایش داده میشود اما بعد از قرار گیزی شماره درست خطا ناپدید نمیشود و دکمه تایید کار نمیکند
//