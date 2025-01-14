import GeoFilter from '@/components/base/filters/GeoFilter';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import Modal from '@/components/base/modal/Modal';

const RegisterSupplyRangeModal = ({ open, setOpen }) => {

    return (
        <Modal open={open} setOpen={setOpen} title="ثبت آدرس">
            <div className='flex flex-col w-full gap-4'>
                <InputTypeBase type="1" label="عنوان" required />
                <GeoFilter label="موقعیت" required />
            </div>
        </Modal>
    );
};

export default RegisterSupplyRangeModal;