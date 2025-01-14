import GeoFilter from '@/components/base/filters/GeoFilter';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import Modal from '@/components/base/modal/Modal';

const RegisterAddressModal = ({ open, setOpen, id }) => {

    return (
        <Modal open={open} setOpen={setOpen} title="ثبت آدرس">
            <div className='flex flex-col w-full gap-4'>
                <InputTypeBase type="1" label="عنوان" required />
                <GeoFilter label="موقعیت" multiSelect required />
            </div>
        </Modal>
    );
};

export default RegisterAddressModal;