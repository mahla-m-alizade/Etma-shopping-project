// import { handleLogin } from '@/api/apis';
// import PhoneNumberInput from '@/components/base/input/PhonenumberInput';
// import Modal from '@/components/base/modal/Modal';
// import { useState } from 'react';
// import ReactOtpInput from 'react-otp-input';

// const LoginModal = ({ open, setOpen }) => {
//   const [isOtpStep, setOtpStep] = useState(false);
//   const [phone, setPhone] = useState('');
//   const [otp, setOtp] = useState('');
//   const [otpInfo, setOtpInfo] = useState({});
//   const [authInfo, setAuthInfo] = useState();
//   const [loading, setLoading] = useState(false);

//   const handleSendCode = async () => {
//     setLoading(true);
//     const res = await handleLogin({
//       actcode: 2,
//       Message: 'تست پیامک******',
//       Mobile: phone
//     });
//     setOtpInfo(res);
//     if (res?.ID) {
//       setOtpStep(true);
//     }
//     setLoading(false);
//   };

//   const handleAuth = async () => {
//     setLoading(true);
//     const res = await handleLogin({
//       actcode: 3,
//       Mobile: phone,
//       Param: otp,
//       IdSelected: otpInfo.ID
//     });
//     setAuthInfo(res);
//     if (res.status) {
//       handleClose();
//       const tokenString = JSON.stringify({
//         AccountToken: res.requestBody.AccountToken,
//         AppToken: res.requestBody.AppToken
//       });
//       document.cookie = `tokens=${tokenString}; path=/; expires=Fri, 31 Dec 9999 23:59:59 GMT`;
//     }
//     setLoading(false);
//   };

//   return (
//     <Modal open={open} setOpen={setOpen}>
//       {!isOtpStep && (
//         <div className="w-12/12" dir="ltr">
//           <p className="text-right text-gray-700">
//             شمارهٔ موبایل خود را وارد کنید
//           </p>
//           <p className="text-right text-gray-700">
//             کد تأیید به این شماره پیامک می‌شود.
//           </p>
//           <PhoneNumberInput
//             className="flex justify-center items-center text-gray-800 pl-8 text-2xl font-normal h-18 border border-primary hover:border-2 hover:border-primary rounded-md"
//             onChange={(e) => setPhone(e.target.value)}
//           />
//           <p className="text-right text-gray-700">
//             شرایط استفاده از خدمات و حریم خصوصی دیوار را می‌پذیرم.
//           </p>
//         </div>
//       )}
//       {isOtpStep && (
//         <div className="flex flex-col items-center space-y-4">
//           <p className="text-sm text-slate-600">
//             6 رقم کد ارسالی به شماره{' '}
//             <span className="font-bold py-2">{phone}</span>وارد کنید.
//           </p>
//           {authInfo?.Msg && (
//             <p className="text-sm text-right text-primary">{authInfo?.Msg}</p>
//           )}
//           <div className="flex items-center space-x-2" dir="ltr">
//             <ReactOtpInput
//               value={otp}
//               onChange={setOtp}
//               numInputs={6}
//               renderSeparator={<span>-</span>}
//               inputStyle={{
//                 border: '1px #155e75 solid',
//                 width: '30px',
//                 height: '35px',
//                 color: 'black',
//                 borderRadius: '50'
//               }}
//               renderInput={(props) => <input {...props} />}
//             />
//           </div>
//           <p className="text-xs text-gray-500 mt-4 mb-4">
//             کد را دریافت نکردید?{' '}
//             <span
//               className="font-bold cursor-pointer"
//               onClick={() => setOtpStep(false)}
//             >
//               ارسال دوباره
//             </span>
//           </p>
//         </div>
//       )}
//     </Modal>
//   );
// };

// export default LoginModal;


// ==================================================================================================================


import { handleLogin } from '@/api/apis';
import PhoneNumberInput from '@/components/base/input/PhonenumberInput';
import Modal from '@/components/base/modal/Modal';
import { useAuth } from '@/context/authContext';
import { useRouter } from 'node_modules/next/navigation';
import { useState } from 'react';
import OtpInput from 'react-otp-input';

const LoginModal = ({ open, setOpen }) => {
  const [isOtpStep, setOtpStep] = useState(false);
  const [PhoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState(false)
  const [otpInfo, setOtpInfo] = useState({});
  const [authInfo, setAuthInfo] = useState();
  const [loading, setLoading] = useState(false);
  const { login } = useAuth()
  const router = useRouter();
  // const { phone, id } = router.query;



  const validatePhoneNumber = (number) => {
    const regex = /^\\+?\\d{10,14}$/;
    return regex.test(number);
  };

  const handleSubmit = async () => {
    // e.preventDefault();
    console.log('handleSubmit');
    if (!validatePhoneNumber(PhoneNumber)) {
      setError(true);
      return;
    }

  }



  return (
    <Modal open={open} setOpen={setOpen} handleSubmit={handleSubmit} error={error} >
      {!isOtpStep && (
        <div className="w-12/12" dir="ltr">
          <PhoneNumberInput
            className="flex justify-center items-center text-gray-800 pl-8 text-2xl font-normal h-18 border border-primary hover:border-2 hover:border-primary rounded-md"
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
          <div className={`${error ? 'text-red-600 text-xs text-right mt-4' : ''}`}>
            {error ? 'شماره موبایل نامعتبر است' : ''}
          </div>
        </div>
      )}
      {isOtpStep && (
        <div className="flex flex-col items-center space-y-4">

          {authInfo?.Msg && (
            <p className="text-sm text-right text-primary">{authInfo?.Msg}</p>
          )}
          <div className="flex items-center space-x-2" dir="ltr">
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={6}
              renderSeparator={<span>-</span>}
              inputStyle={{
                border: '1px #155e75 solid',
                width: '30px',
                height: '35px',
                color: 'black',
                borderRadius: '50'
              }}
              renderInput={(props) => <input {...props} />}
            />
          </div>
        </div>
      )}
    </Modal>
  );
};

export default LoginModal;
