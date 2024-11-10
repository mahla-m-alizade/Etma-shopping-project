import FromCreator from '@/components/form/FromCreator';

const FeatureProductStep = ({ parameters, handleParameters }) => {
  return (
    <FromCreator parameters={parameters} handler={() => handleParameters()} />
  );
};

export default FeatureProductStep;
