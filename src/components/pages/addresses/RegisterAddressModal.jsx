import SingleSelectGeoFilter from '@/components/base/filters/SingleSelectGeoFilter';
import TextInput from '@/components/base/input/TextInput';
import Modal from '@/components/base/modal/Modal';
import { useState } from 'react';

const RegisterAddressModal = ({ open, setOpen, id }) => {
  const [provincesId, setProvincesId] = useState(null);
  const [cityId, setCityId] = useState(null);
  const [placeId, setPlaceId] = useState(null);
  const [value, SetValue] = useState(null);

  console.log(provincesId,
    cityId,
    value,
    placeId);

  return (
    <Modal open={open} setOpen={setOpen} title="ثبت آدرس">
      <div className="flex flex-col w-full gap-4">
        <TextInput label="عنوان" value={value} onChange={(e) => SetValue(e.target.value)} required />
        <SingleSelectGeoFilter
          label="موقعیت"
          provincesId={provincesId}
          cityId={cityId}
          placeId={placeId}
          handleProvincesId={(id) => setProvincesId(id)}
          handleCityId={(id) => setCityId(id)}
          handlePlaceId={(id) => setPlaceId(id)}
          required
        />
      </div>
    </Modal>
  );
};

export default RegisterAddressModal;
