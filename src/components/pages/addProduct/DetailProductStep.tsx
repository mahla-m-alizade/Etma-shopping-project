import TextInput from '@/components/input/TextInput';
import BusinessSelect from '@/components/select/BusinessSelect';
import CategorySelect from '@/components/select/CategorySelect';
import ProductTypeSelect from '@/components/select/PorductTypeSelect';
import TextField from '@/components/textField/TextField';
import { useState } from 'react';

const DetailProductStep = () => {
  const [formInfo, setFormInfo] = useState({
    businessID: null,
    selectedIds: []
  });

  return (
    <div className="flex-1 flex flex-col gap-y-4 mx-28">
      <BusinessSelect
        title="بیزینس"
        value={formInfo.businessID}
        onClick={(e) => {}}
      />
      <CategorySelect
        title="دسته بندی"
        id={formInfo.selectedIds[0]}
        handleClickedId={(id) =>
          setFormInfo((prev) => ({
            ...prev,
            selectedIds: [id]
          }))
        }
      />
      <ProductTypeSelect title="نوع" />
      <TextInput title="عنوان" />
      <TextField title="توضیحات" />
    </div>
  );
};

export default DetailProductStep;
