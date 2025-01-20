import { handleAddress } from '@/api/apis';
import MultiSelectGeoFilter from '@/components/base/filters/MultiSelectGeoFilter';
import SingleSelectGeoFilter from '@/components/base/filters/SingleSelectGeoFilter';
import TextInput from '@/components/base/input/TextInput';
import ButtonLoader from '@/components/base/loaders/ButtonLoader';
import Modal from '@/components/base/modal/Modal';
import { useEffect, useState } from 'react';

const SupplyRangeModal = ({ prevData, open, setOpen, id, refetch }) => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  // const [provincesIds, setProvincesIds] = useState([]);
  // const [cityIds, setCityIds] = useState([]);
  // const [placeIds, setPlaceIds] = useState([]);
  // const [provincesId, setProvincesId] = useState(null);

  // {
  //   "id": 1,
  //     "dateTime": "2024-11-30T14:05:33.68",
  //       "name": "کل کشور",
  //         "isDeleted": 0,
  //           "countryArray": "[1]",
  //             "countryArrayName": "ایران",
  //               "provinceArray": "[0]",
  //                 "provinceArrayName": "همه",
  //                   "cityArray": "[0]",
  //                     "cityArrayName": "همه",
  //                       "placeArray": "[0]",
  //                         "placeArrayName": "همه",
  //                           "accountToken": "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0"
  // }
  const [data, setData] = useState({
    name: [],
    countryArray: [1],
    provinceArray: [],
    cityArray: [],
    placeArray: []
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
      countryArray: [1],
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
    <Modal open={open} setOpen={setOpen} title="ثبت آدرس">
      <div className="flex flex-col w-full gap-4">
        <TextInput
          label="نام"
          value={data.name}
          onChange={(e) => handleChange('name', e.target.value)}
          required
        />
        <MultiSelectGeoFilter
          label="موقعیت"
          provincesId={data.provincesId}
          cityId={data.cityId}
          placeId={data.placeId}
          handleProvincesId={(id) => handleChange('provincesId', id)}
          handleCityId={(id) => handleChange('cityId', id)}
          handlePlaceId={(id) => handleChange('placeId', id)}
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

export default SupplyRangeModal;