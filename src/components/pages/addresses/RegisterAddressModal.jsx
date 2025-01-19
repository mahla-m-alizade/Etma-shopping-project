import { handleAddress } from '@/api/apis';
import SingleSelectGeoFilter from '@/components/base/filters/SingleSelectGeoFilter';
import TextInput from '@/components/base/input/TextInput';
import Modal from '@/components/base/modal/Modal';
import { useState } from 'react';

const RegisterAddressModal = ({ open, setOpen, id }) => {
  const [error, setError] = useState('');
  const [data, setDate] = useState({
    name: '',
    provincesId: '',
    cityId: '',
    placeID: '',
    address: '',
    additionalAddress: '',
    zipCode: ''
  });

  console.log(data)

  const handleChange = (key, value) => {
    setDate((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSubmit = async () => {
    const { provincesId, cityId, placeId, value } = data;
    await handleAddress({
      name: value,
      provinceID: provincesId,
      cityID: cityId,
      placeID: placeId,
      address: '',
      additionalAddress: '',
      zipCode: '',
      id
    });
  };

  return (
    <Modal open={open} setOpen={setOpen} title="ثبت آدرس">
      <div className="flex flex-col w-full gap-4">
        <TextInput
          label="نام"
          value={data.value}
          onChange={(e) => handleChange('name', e.target.value)}
          required
        />
        <SingleSelectGeoFilter
          label="موقعیت"
          provincesId={data.provincesId}
          cityId={data.cityId}
          placeId={data.placeId}
          handleProvincesId={(id) => handleChange('provincesId', id)}
          handleCityId={(id) => handleChange('cityId', id)}
          handlePlaceId={(id) => handleChange('placeId', id)}
          required
        />
        <TextInput
          label="آدرس"
          value={data.value}
          onChange={(e) => handleChange('address', e.target.value)}
          required
        />
        <TextInput
          label="آدرس اضافی"
          value={data.value}
          onChange={(e) => handleChange('additionalAddress', e.target.value)}
          required
        />
        <TextInput
          label="کد پستی"
          value={data.value}
          onChange={(e) => handleChange('zipCode', e.target.value)}
          required
        />
        <div className={`mt-8 sm:mt-6 w-full`}>
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex w-full justify-center rounded-md bg-primary text-sm font-semibold text-white shadow-sm hover:bg-primary"
          >
            ثبت آدرس
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default RegisterAddressModal;