


import Modal from '@/components/base/modal/Modal';
import Login from './Login';
const LoginModal = ({ open, setOpen }) => {

  return (
    <Modal
      title='ورود | ثبت‌نام '
      open={open}
      setOpen={setOpen}
    >
      <Login setOpen={setOpen} />
    </Modal>
  );
};

export default LoginModal;