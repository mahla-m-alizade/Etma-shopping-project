import { handleAddress } from '@/api/apis';
import SingleSelectGeoFilter from '@/components/base/filters/SingleSelectGeoFilter';
import TextInput from '@/components/base/input/TextInput';
import ButtonLoader from '@/components/base/loaders/ButtonLoader';
import Modal from '@/components/base/modal/Modal';
import { useEffect, useState } from 'react';

const AddressModal = ({ prevData, open, setOpen, id, refetch }) => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    name: '',
    provincesId: '',
    cityId: '',
    placeId: '',
    address: '',
    additionalAddress: '',
    zipCode: ''
  });


  useEffect(() => {
    if (prevData) {
      setData({
        name: prevData?.title,
        provincesId: prevData?.provinceId,
        cityId: prevData?.cityId,
        placeId: prevData?.placeId,
        address: prevData?.address,
        additionalAddress: prevData?.additionalAddress,
        zipCode: prevData?.zipCode
      })
    } else {
      setData({
        name: '',
        provincesId: '',
        cityId: '',
        placeId: '',
        address: '',
        additionalAddress: '',
        zipCode: ''
      })
    }
  }, [prevData])


  const handleChange = (key, value) => {
    setData((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    const res = await handleAddress({
      title: data.name,
      countryId: 1,
      provinceId: data.provincesId,
      cityId: data.cityId,
      placeId: data.placeId,
      address: data.address,
      additionalAddress: data.additionalAddress,
      zipCode: data.zipCode,
      id
    });
    if (res[0].Status === 1) {
      setOpen(false);
      refetch();
      setLoading(false)
    }
  };

  return (
    <Modal open={open} setOpen={setOpen} title={`${id ? 'ویرایش' : 'ثبت'} آدرس`}>
      <div className="flex flex-col w-full gap-4">
        <TextInput
          label="نام"
          value={data.name}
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
          value={data.address}
          onChange={(e) => handleChange('address', e.target.value)}
          required
        />
        <TextInput
          label="آدرس اضافی"
          value={data.additionalAddress}
          onChange={(e) => handleChange('additionalAddress', e.target.value)}
          required
        />
        <TextInput
          label="کد پستی"
          value={data.zipCode}
          onChange={(e) => handleChange('zipCode', e.target.value)}
          required
        />
        <div className={`mt-8 sm:mt-6 w-full`}>
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex w-full justify-center rounded-md bg-primary text-sm font-semibold text-white shadow-sm hover:bg-primary"
          >
            {
              loading ? <ButtonLoader /> : 'ثبت آدرس'
            }
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default AddressModal;