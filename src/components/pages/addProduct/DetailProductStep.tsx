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
    <div className="flex-1 flex flex-col gap-y-2 mx-28">
      <BusinessSelect
        title="بیزینس"
        value={formInfo.businessID}
        onClick={(e) => {}}
      />
      <CategorySelect
        title="دسته بندی"
        values={formInfo.selectedIds}
        onClick={(id, level) =>
          setFormInfo((prev) => ({
            ...prev,
            selectedIds: [
              ...prev.selectedIds.slice(0, level), // Keep elements up to the current level
              id, // Insert or replace the element at the current level
              ...prev.selectedIds.slice(level + 1) // Keep the rest after the current level
            ]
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
