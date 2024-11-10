import TextInput from '../input/TextInput';
import Select from '../select/Select';

const FromCreator = ({ parameters, handler, effectiveInPrice }) => {
  return (
    <div className="flex-1 flex flex-col gap-y-4 mx-28">
      {parameters?.map(({ effectiveInPrice, items, title }) => (
        <div className="flex flex-row gap-4">
          <div className={`${effectiveInPrice ? 'w-6/12' : 'w-full'}`}>
            <Select title={title} items={items} onClick={handler} />
          </div>
          {effectiveInPrice && (
            <div className="w-6/12">
              <TextInput
                title="قیمت"
                value=""
                handleChangeValue={(value) =>
                  handleRegisterFrom('productName', value)
                }
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FromCreator;

// [
//   {
//       "ID": 3,
//       "Datetime": "2024-05-26T23:45:40.277",
//       "Title": "مدل",
//       "BusinessID": 1,
//       "FormID": 3,
//       "TypeInput": 6,
//       "SelectableValues": "[8,10,11]",
//       "DefaultValue": null,
//       "MaskValue": null,
//       "EffectiveInPrice": false,
//       "IsNecessary": 0,
//       "SetDetail": "[{\"ID\":8,\"Datetime\":\"2024-05-26T23:46:53.877\",\"Name\":\"1390\",\"BusinessID\":1,\"MasterID\":3,\"IsDeleted\":0}]",
//       "SelectedValues": "[10]",
//       "IsDeleted": 0
//   },
//   {
//       "ID": 4,
//       "Datetime": "2024-05-27T00:49:06.3",
//       "Title": "کیلومتر کارکرد",
//       "BusinessID": 1,
//       "FormID": 3,
//       "TypeInput": 3,
//       "SelectableValues": null,
//       "DefaultValue": null,
//       "MaskValue": null,
//       "EffectiveInPrice": false,
//       "IsNecessary": 0,
//       "SetDetail": null,
//       "SelectedValues": "150000",
//       "IsDeleted": 0
//   },
//   {
//       "ID": 5,
//       "Datetime": "2024-05-27T01:03:13.99",
//       "Title": "وضعیت بدنه",
//       "BusinessID": 1,
//       "FormID": 3,
//       "TypeInput": 1,
//       "SelectableValues": null,
//       "DefaultValue": null,
//       "MaskValue": null,
//       "EffectiveInPrice": false,
//       "IsNecessary": 0,
//       "SetDetail": null,
//       "SelectedValues": null,
//       "IsDeleted": 0
//   }
// ]
