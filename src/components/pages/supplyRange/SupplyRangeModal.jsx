import { handleSupplyRange } from '@/api/apis';
import MultiSelectGeoFilter from '@/components/base/filters/MultiSelectGeoFilter';
import TextInput from '@/components/base/input/TextInput';
import ButtonLoader from '@/components/base/loaders/ButtonLoader';
import Modal from '@/components/base/modal/Modal';
import { useEffect, useState } from 'react';

const SupplyRangeModal = ({ prevData, open, setOpen, id, refetch }) => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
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
    name: '',
    provincesIds: [],
    cityIds: [],
    placeIds: []
  });

  useEffect(() => {
    if (prevData) {
      setData({
        name: prevData?.name,
        provincesIds: prevData?.provinceArray,
        cityIds: prevData?.cityArray,
        placeIds: prevData?.placeArray
      })
    } else {
      setData({
        name: '',
        provincesIds: [],
        cityIds: [],
        placeIds: []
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
    console.log(data)
    if (data.provincesIds) {
      setError('حداقل یک استان انتخاب کنید.');
      return;
    } 0
    if (data.cityIds) {
      setError('حداقل یک شهر انتخاب کنید.');
      return;
    }
    if (data.placeIds) {
      setError('حداقل یک محله انتخاب کنید.');
      return;
    }
    if (!data.provincesIds && !data.cityIds && !data.placeIds) {
      const res = await handleSupplyRange({ ...data, id });
      if (res[0]?.Status === 1) {
        setOpen(false);
        refetch();
        setLoading(false)
      }
    }
  };

  return (
    <Modal open={open} setOpen={setOpen} title={`${id ? 'ثبت' : 'ویرایش'} محدوده عرضه`}>
      <div className="flex flex-col w-full gap-4">
        <TextInput
          label="نام"
          value={data.name}
          onChange={(e) => handleChange('name', e.target.value)}
          required
        />
        <MultiSelectGeoFilter
          label="موقعیت"
          cityIds={data.cityIds}
          provincesIds={data.provincesIds}
          placeIds={data.placeIds}
          handleCityIds={(ids) => handleChange('cityIds', ids)}
          handleProvincesIds={(ids) => handleChange('provincesIds', ids)}
          handlePlaceIds={(ids) => handleChange('placeIds', ids)}
          error={error}
          required
        />
        <div className={`mt-8 sm:mt-6 w-full`}>
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex w-full justify-center rounded-md bg-primary text-sm font-semibold text-white shadow-sm hover:bg-primary"
          >
            {
              loading ? <ButtonLoader /> : `${id ? 'ثبت' : 'ویرایش'}`
            }
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default SupplyRangeModal;