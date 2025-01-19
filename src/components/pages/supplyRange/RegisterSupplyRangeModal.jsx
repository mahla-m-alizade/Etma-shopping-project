import MultiSelectGeoFilter from '@/components/base/filters/MultiSelectGeoFilter';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import Modal from '@/components/base/modal/Modal';

const RegisterSupplyRangeModal = ({ open, setOpen }) => {
  return (
    <Modal open={open} setOpen={setOpen} title="ثبت محل عرضه">
      <div className="flex flex-col w-full gap-4">
        <InputTypeBase type="1" label="عنوان" required />
        <MultiSelectGeoFilter label="موقعیت" required />
      </div>
    </Modal>
  );
};

export default RegisterSupplyRangeModal;
