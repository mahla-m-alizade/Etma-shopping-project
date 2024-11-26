import { getProductParameter, handleInsertEditProductPricing } from '@/api/endpoint';
import {
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Typography
} from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import FromCreator from '../form/FromCreator';
import TextInput from '../input/TextInput';

const PricingProductModal = ({ open, handleOpen, productId }) => {
  const [error, setError] = useState('');
  const [loading, handleLoading] = useState('');
  const [info, setInfo] = useState();
  const [filters, setFilters] = useState();
  const [pricingInfo, setPricingInfo] = useState({
    ProductId: productId,
    OrginalPrice: null,
    Price: null,
    ArrayParametrID: '["10"]',
    AccountProductCode: '',
    Count: null,
    BusinessID: 1
  });

  console.log(pricingInfo)

  useEffect(() => {
    (async () => {
      const result = await getProductParameter({
        ProductID: productId || 430
      });
      setFilters(
        result?.filter(({ effectiveInPrice }) => effectiveInPrice === true)
      );
    })();
  }, [productId]);

  const updateInfo = (formId, paramID) => {
    setPricingInfo((prev) => {
      const parsedArray = JSON.parse(prev.ArrayParametrID);

      const updatedArray = parsedArray.includes(paramID)
        ? parsedArray.filter((id) => id !== paramID)
        : [...parsedArray, paramID];

      return {
        ...prev,
        ArrayParametrID: JSON.stringify(updatedArray)
      };
    });
  };

  const handleInfo = async (pricingInfo) => {
    console.log(pricingInfo)
    handleLoading(true);
    const res = await handleInsertEditProductPricing(pricingInfo);
    if (res?.error) {
      setError(res?.error.message);
      handleLoading(false);
    }
  }


  return (
    <Dialog
      open={open}
      handler={() => handleOpen(false)}
      className="sm:w-[26rem] max-sm:w-11/12"
    >
      <DialogHeader>
        <Typography variant="h5" className="text-gray-700 text-base">
          {productId ? 'ویرایش قیمت گذاری' : 'ثبت قیمت گذاری جدید'}
        </Typography>
      </DialogHeader>
      <DialogBody divider className="grid place-items-center gap-4 h-auto">
        <p className="text-red-500 text-xs">{error}</p>
        <TextInput
          title="کد محصول"
          value={pricingInfo?.AccountProductCode}
          handleChangeValue={(value) =>
            setPricingInfo((prevState) => ({
              ...prevState,
              AccountProductCode: value
            }))
          }
          className="w-full"
          required
        />
        <FromCreator info={info} parameters={filters} handleInfo={updateInfo} />
        <TextInput
          title="موجودی"
          value={pricingInfo?.Count}
          handleChangeValue={(value) =>
            setPricingInfo((prevState) => ({
              ...prevState,
              Count: +value
            }))
          }
          className="w-full"
          required
        />
        <TextInput
          title="قیمت"
          value={pricingInfo?.OrginalPrice}
          handleChangeValue={(value) =>
            setPricingInfo((prevState) => ({
              ...prevState,
              OrginalPrice: +value
            }))
          } className="w-full"
          required
        />
        <TextInput
          title="قیمت بدون تخفیف"
          value={pricingInfo?.Price}
          handleChangeValue={(value) =>
            setPricingInfo((prevState) => ({
              ...prevState,
              Price: +value
            }))
          } className="w-full"
          required
        />
      </DialogBody>
      <DialogFooter className="space-x-2 gap-4">
        <Button
          variant="text"
          className="border-2 border-cyan-700 text-cyan-700"
          onClick={() => handleOpen(false)}
        >
          بستن
        </Button>
        <Button
          className="bg-cyan-700 disabled:bg-gray-600"
          onClick={() => handleInfo(pricingInfo)}
          loading={loading}
        >
          ثبت
        </Button>
      </DialogFooter>
    </Dialog>
  );
};

export default PricingProductModal;
