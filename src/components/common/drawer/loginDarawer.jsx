import { handleLogin } from '@/api/endpoint';
import {
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Input,
  Typography
} from '@material-tailwind/react';
import { FaPhoneAlt } from 'react-icons/fa';
import ReactOtpInput from 'react-otp-input';

const LoginModal = ({ isOpen, handleClose }) => {
  const [isOtpStep, setOtpStep] = useState(false);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpInfo, setOtpInfo] = useState({});
  const [authInfo, setAuthInfo] = useState();
  const [loading, setLoading] = useState(false);

  const handleSendCode = async () => {
    setLoading(true);
    const res = await handleLogin({
      actcode: 2,
      Message: 'تست پیامک******',
      Mobile: phone
    });
    setOtpInfo(res);
    if (res?.ID) {
      setOtpStep(true);
    }
    setLoading(false);
  };

  import { useState } from 'react';

  const handleAuth = async () => {
    setLoading(true); // Assume setLoading is a state setter for showing a loading spinner

    try {
      const res = await handleLogin({
        actcode: 3,
        Mobile: phone,
        Param: otp,
        IdSelected: otpInfo.ID
      });

      setAuthInfo(res); // Assume setAuthInfo stores the response in state/context

      if (res.status) {
        handleClose();

        const tokenString = JSON.stringify({
          AccountToken: res.requestBody.AccountToken,
          AppToken: res.requestBody.AppToken
        });

        document.cookie = `tokens=${tokenString}; path=/; expires=Fri, 31 Dec 9999 23:59:59 GMT`;
      }
    } catch (error) {
      console.error('Error during authentication:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      handler={() => handleOpen(false)}
      className="sm:w-[26rem] max-sm:w-11/12"
    >
      <DialogHeader>
        <Typography variant="h5" className="text-gray-700 text-base">
          ورود / ثبت نام
        </Typography>
      </DialogHeader>
      <DialogBody divider className="grid place-items-center gap-4 h-auto">
        {!isOtpStep && (
          <div className="w-10/12" dir="ltr">
            <p className="text-right text-gray-700">شماره تلفن</p>
            <Input
              icon={
                <FaPhoneAlt
                  size={20}
                  className="h-full mt-5 ml-2 text-primary "
                />
              }
              color="cyan"
              className="flex justify-center items-center text-gray-800 pl-8 text-2xl font-normal h-18 border border-primary hover:border-2 hover:border-primary rounded-md"
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        )}
        {isOtpStep && (
          <div className="flex flex-col items-center space-y-4">
            <p className="text-sm text-slate-600">
              6 رقم کد ارسالی به شماره{' '}
              <span className="font-bold py-2">{phone}</span>وارد کنید.
            </p>
            {authInfo?.Msg && (
              <p className="text-sm text-right text-primary">{authInfo?.Msg}</p>
            )}
            <div className="flex items-center space-x-2" dir="ltr">
              <ReactOtpInput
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
            <p className="text-xs text-gray-500 mt-4 mb-4">
              کد را دریافت نکردید?{' '}
              <span
                className="font-bold cursor-pointer"
                onClick={() => setOtpStep(false)}
              >
                ارسال دوباره
              </span>
            </p>
          </div>
        )}
      </DialogBody>
      <DialogFooter className="space-x-2 gap-4">
        <Button
          variant="text"
          className="border-2 border-primary text-primary"
          onClick={() => setOtpStep(false)}
        >
          بستن
        </Button>
        {!isOtpStep && (
          <Button
            className="bg-primary disabled:bg-gray-600"
            onClick={() => setOtpStep(true)}
            disabled={phone.length < 11}
            loading={loading}
          >
            تایید و ادامه
          </Button>
        )}
        {isOtpStep && (
          <Button
            className="bg-primary disabled:bg-gray-600"
            onClick={handleAuth}
          >
            ورود
          </Button>
        )}
      </DialogFooter>
    </Dialog>
  );
};

export default LoginModal;
