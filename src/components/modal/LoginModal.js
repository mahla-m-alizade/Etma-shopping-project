import {
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Input,
  Typography
} from '@material-tailwind/react';
import { useState } from 'react';
import { FaPhoneAlt } from 'react-icons/fa';


const LoginModal = ({ isOpen, handleOpen }) => {
  const [isOtpStep, setOtpStep] = useState(false);
  const [phone, setPhone] = useState('');

  const handleLogin = () => {

  }
  return (
    <Dialog open={isOpen} handler={() => handleOpen(false)} className='w-3/12'>
      <DialogHeader>
        <Typography variant="h5" className='text-gray-700 text-base'>
          ورود / ثبت نام
        </Typography>
      </DialogHeader>
      <DialogBody divider className="grid place-items-center gap-4 h-32">
        {
          !isOtpStep && (
            <div className="w-10/12" dir='ltr'>
              <p className='text-right text-gray-700'>شماره تلفن</p>
              <Input icon={<FaPhoneAlt size={20} className='h-full mt-5 ml-2 text-cyan-700 ' />} color="cyan" className='flex justify-center items-center text-gray-800 pl-8 text-2xl font-normal h-18 border border-cyan-800 hover:border-2 hover:border-cyan-800 rounded-md' onChange={(e) => setPhone(e.target.value)} />
            </div>
          )
        }
        {
          isOtpStep && (
            <div class="flex flex-col items-center space-y-4">
              <p class="text-sm text-slate-600">6 رقم کد ارسالی به شماره <span class="font-bold">{phone}</span>وارد کنید.</p>
              <div class="flex items-center space-x-2">
                <input
                  type="text"
                  maxlength="1"
                  class="w-10 h-10 bg-transparent text-center placeholder:text-slate-400 text-slate-700 text-lg border border-slate-200 rounded-md transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                  oninput="handleChange(this, 0)"
                  onkeydown="handleBackspace(event, 0)"
                />
                <input
                  type="text"
                  maxlength="1"
                  class="w-10 h-10 bg-transparent text-center placeholder:text-slate-400 text-slate-700 text-lg border border-slate-200 rounded-md transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                  oninput="handleChange(this, 1)"
                  onkeydown="handleBackspace(event, 1)"
                />
                <input
                  type="text"
                  maxlength="1"
                  class="w-10 h-10 bg-transparent text-center placeholder:text-slate-400 text-slate-700 text-lg border border-slate-200 rounded-md transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                  oninput="handleChange(this, 2)"
                  onkeydown="handleBackspace(event, 2)"
                />
                <span class="text-2xl mx-2 text-slate-700">-</span>
                <input
                  type="text"
                  maxlength="1"
                  class="w-10 h-10 bg-transparent text-center placeholder:text-slate-400 text-slate-700 text-lg border border-slate-200 rounded-md transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                  oninput="handleChange(this, 3)"
                  onkeydown="handleBackspace(event, 3)"
                />
                <input
                  type="text"
                  maxlength="1"
                  class="w-10 h-10 bg-transparent text-center placeholder:text-slate-400 text-slate-700 text-lg border border-slate-200 rounded-md transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                  oninput="handleChange(this, 4)"
                  onkeydown="handleBackspace(event, 4)"
                />
                <input
                  type="text"
                  maxlength="1"
                  class="w-10 h-10 bg-transparent text-center placeholder:text-slate-400 text-slate-700 text-lg border border-slate-200 rounded-md transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                  oninput="handleChange(this, 5)"
                  onkeydown="handleBackspace(event, 5)"
                />
              </div>
              <p class="text-xs text-slate-400 mt-4">
                کد را دریافت نکردید? <span class="font-bold cursor-pointer" onClick={() => setOtpStep(false)}>ارسال دوباره</span>
              </p>
            </div>
          )
        }
      </DialogBody>
      <DialogFooter className="space-x-2 gap-4">
        <Button variant="text" className='border-2 border-cyan-700 text-cyan-700' onClick={() => handleOpen(false)}>
          بستن
        </Button>
        {!isOtpStep && (
          <Button className="bg-cyan-700" onClick={() => setOtpStep(true)}>
            تایید و ادامه
          </Button>
        )

        }
        {
          isOtpStep && (
            <Button className="bg-cyan-700" onClick={handleLogin}>
              ورود
            </Button>
          )
        }
      </DialogFooter>
    </Dialog >
  );
};

export default LoginModal;
