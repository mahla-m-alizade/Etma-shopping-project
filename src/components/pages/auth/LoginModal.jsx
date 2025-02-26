


import Modal from '@/components/base/modal/Modal';
import Login from './Login';
const LoginModal = ({ open, setOpen }) => {

  return (
    <Modal
      titleCenter='ورود یا ثبت‌نام'
      open={open}
      setOpen={setOpen}
    >
      <Login setOpen={setOpen} />
    </Modal>
  );
};

export default LoginModal;