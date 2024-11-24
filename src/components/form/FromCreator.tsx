import Select from '../select/Select';

const FromCreator = ({ parameters, info, handleInfo }) => {
  return (
    <div className="flex-1 flex flex-col gap-y-4 w-full">
      {parameters?.map((parameter) => (
        <div className="flex flex-row gap-4 justify-center w-full">
          <div className="w-full">
            <Select
              title={parameter.title}
              items={parameter.items}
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
      ))}
    </div>
  );
};

export default FromCreator;
