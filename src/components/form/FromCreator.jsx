import Select from '../select/Select';

const FromCreator = ({ parameters, info, handleInfo }) => {
  console.log('parameters', parameters);
  return (
    <div className="flex-1 flex flex-col gap-y-4 w-full">
      {parameters?.map((parameter) => {
        console.log(parameter);
        return (
          <div
            className="flex flex-row gap-4 justify-center w-full"
            key={parameter.id}
          >
            <div className="w-full">
              <Select
                title={parameter.title}
                items={parameter.items}
                required={!!parameter.isNecessary}
                value={parameter.items?.[0]?.ID || ''} // Set default value to the first item's ID, or an empty string if no items
                onClick={(e) =>
                  handleInfo({
                    ...parameter,
                    items: parameter.items.map((item) => item.ID),
                    value: e.target.value
                  })
                }
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FromCreator;
